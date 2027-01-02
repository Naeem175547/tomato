import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { getDistance } from 'geolib';
import { DataSource, In, IsNull, LessThan, Repository } from 'typeorm';
import { Address } from '../address/address.entity.js';
import { CartItem } from '../cart/cart-item.entity.js';
import type { TokenUser } from '../common/types/auth.types.js';
import { Restaurant } from '../restaurant/restaurant.entity.js';
import { OrderProducer } from '../producers/order.producer.js';
import { RealtimeService } from '../realtime/realtime.service.js';
import { PlaceOrderInput } from './dto/place-order.input.js';
import { Order, OrderStatus, PaymentMethod } from './order.entity.js';

const paymentMethods: PaymentMethod[] = ['razorpay', 'stripe'];

const nextSellerStatus: Partial<Record<OrderStatus, OrderStatus>> = {
  placed: 'accepted',
  accepted: 'preparing',
  preparing: 'ready_for_rider',
};

const nextRiderStatus: Partial<Record<OrderStatus, OrderStatus>> = {
  rider_assigned: 'picked_up',
  picked_up: 'delivered',
};

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(CartItem)
    private readonly cartRepo: Repository<CartItem>,
    @InjectRepository(Address)
    private readonly addressRepo: Repository<Address>,
    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,
    private readonly dataSource: DataSource,
    private readonly orderProducer: OrderProducer,
    private readonly realtime: RealtimeService,
  ) {}

  async getOrderForPayment(orderId: number) {
    const order = await this.orderRepo.findOneBy({ id: orderId, status: true });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.paymentStatus !== 'pending') {
      throw new BadRequestException('Order already paid');
    }
    if (order.expiresAt && order.expiresAt < new Date()) {
      throw new BadRequestException('Order expired, please place it again');
    }
    return {
      orderId: order.id,
      userId: order.userId,
      amount: order.totalAmount,
      currency: 'INR',
      paymentMethod: order.paymentMethod,
    };
  }

  async markOrderPaid(orderId: number) {
    const result = await this.orderRepo.update(
      { id: orderId, paymentStatus: 'pending' },
      { paymentStatus: 'paid' },
    );

    if (!result.affected) {
      return;
    }

    const order = await this.orderRepo.findOneBy({ id: orderId });

    if (order) {
      this.realtime.emitToUser(order.userId, 'order:status', {
        orderId,
        paymentStatus: 'paid',
      });
    }
  }

  async assignRider(orderId: number, riderUserId: number, riderPhone: string) {
    if (!Number.isInteger(riderUserId) || typeof riderPhone !== 'string') {
      throw new BadRequestException('riderUserId and riderPhone are required');
    }

    const result = await this.orderRepo.update(
      {
        id: orderId,
        orderStatus: 'ready_for_rider',
        riderUserId: IsNull(),
        status: true,
      },
      { orderStatus: 'rider_assigned', riderUserId, riderPhone },
    );

    if (!result.affected) {
      throw new ConflictException('Order is already taken or not ready');
    }

    const order = await this.orderRepo.findOneBy({ id: orderId });

    if (order) {
      this.realtime.emitToUser(order.userId, 'order:status', {
        orderId,
        orderStatus: 'rider_assigned',
      });
    }

    return { orderId, orderStatus: 'rider_assigned' };
  }

  async updateRiderStatus(
    orderId: number,
    riderUserId: number,
    orderStatus: string,
  ) {
    if (!Number.isInteger(riderUserId)) {
      throw new BadRequestException('riderUserId is required');
    }

    const order = await this.orderRepo.findOneBy({
      id: orderId,
      riderUserId,
      status: true,
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    const next = nextRiderStatus[order.orderStatus];

    if (!next) {
      throw new BadRequestException('Order can not be changed now');
    }

    if (orderStatus !== next) {
      throw new BadRequestException(`Next status must be ${next}`);
    }

    order.orderStatus = next;
    await this.orderRepo.save(order);

    this.realtime.emitToUser(order.userId, 'order:status', {
      orderId,
      orderStatus: next,
    });

    return { orderId, orderStatus: next };
  }

  async getRiderCurrentOrder(riderUserId: number) {
    const order = await this.orderRepo.findOne({
      where: {
        riderUserId,
        orderStatus: In(['rider_assigned', 'picked_up']),
        status: true,
      },
      relations: { items: true },
    });

    if (!order) {
      throw new NotFoundException('No current order');
    }

    return order;
  }

  async cancelExpiredOrders() {
    const where = {
      paymentStatus: 'pending' as const,
      orderStatus: 'placed' as const,
      expiresAt: LessThan(new Date()),
      status: true,
    };

    const expired = await this.orderRepo.find({
      where,
      select: { id: true, userId: true },
    });

    if (expired.length === 0) {
      return 0;
    }

    const result = await this.orderRepo.update(
      { ...where, id: In(expired.map((o) => o.id)) },
      { orderStatus: 'cancelled' },
    );

    for (const order of expired) {
      this.realtime.emitToUser(order.userId, 'order:status', {
        orderId: order.id,
        orderStatus: 'cancelled',
      });
    }

    return result.affected ?? 0;
  }

  async getMyOrders(user: TokenUser) {
    if (user.role !== 'customer') {
      throw new ForbiddenException('Only customers have orders');
    }

    return this.orderRepo.find({
      where: { userId: user.id, status: true },
      relations: { items: true },
      order: { createdAt: 'DESC' },
    });
  }

  async getRestaurantOrders(user: TokenUser, restaurantId: number) {
    if (user.role !== 'seller') {
      throw new ForbiddenException('Only sellers can see restaurant orders');
    }

    const restaurant = await this.restaurantRepo.findOneBy({
      id: restaurantId,
      ownerId: user.id,
      status: true,
    });
    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    return this.orderRepo.find({
      where: { restaurantId, paymentStatus: 'paid', status: true },
      relations: { items: true },
      order: { createdAt: 'DESC' },
    });
  }

  async updateOrderStatus(
    user: TokenUser,
    orderId: number,
    orderStatus: string,
  ) {
    if (user.role !== 'seller') {
      throw new ForbiddenException('Only sellers can update orders');
    }

    const order = await this.orderRepo.findOne({
      where: { id: orderId, status: true },
      relations: { items: true },
    });
    const restaurant =
      order &&
      (await this.restaurantRepo.findOneBy({
        id: order.restaurantId,
        ownerId: user.id,
        status: true,
      }));
    if (!order || !restaurant) {
      throw new NotFoundException('Order not found');
    }

    if (order.paymentStatus !== 'paid') {
      throw new BadRequestException('Order is not paid');
    }

    const next = nextSellerStatus[order.orderStatus];
    if (!next) {
      throw new BadRequestException('Order can not be changed now');
    }
    if (orderStatus !== next) {
      throw new BadRequestException(`Next status must be ${next}`);
    }

    order.orderStatus = next;
    const saved = await this.orderRepo.save(order);

    if (next === 'ready_for_rider') {
      this.orderProducer.publishOrderReady({
        orderId: order.id,
        restaurantId: restaurant.id,
        latitude: restaurant.latitude,
        longitude: restaurant.longitude,
      });
    }

    this.realtime.emitToUser(order.userId, 'order:status', {
      orderId: order.id,
      orderStatus: next,
    });

    return saved;
  }

  async placeOrder(user: TokenUser, input: PlaceOrderInput) {
    if (user.role !== 'customer') {
      throw new ForbiddenException('Only customers can place orders');
    }

    const paymentMethod = paymentMethods.find(
      (method) => method === input.paymentMethod,
    );
    if (!paymentMethod) {
      throw new BadRequestException('Invalid payment method');
    }

    const address = await this.addressRepo.findOneBy({
      id: input.addressId,
      userId: user.id,
      status: true,
    });
    if (!address) {
      throw new NotFoundException('Address not found');
    }

    const cartItems = await this.cartRepo.find({
      where: { userId: user.id, status: true },
      relations: { menuItem: true, restaurant: true },
    });
    if (cartItems.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    const restaurant = cartItems[0].restaurant;
    if (!restaurant.status || !restaurant.isVerified) {
      throw new NotFoundException('Restaurant not found');
    }
    if (!restaurant.isOpen) {
      throw new BadRequestException('Restaurant is closed');
    }

    for (const cartItem of cartItems) {
      if (!cartItem.menuItem.status || !cartItem.menuItem.isAvailable) {
        throw new BadRequestException(
          `${cartItem.menuItem.name} is sold out. Remove it from your cart.`,
        );
      }
    }

    const items = cartItems.map((cartItem) => ({
      menuItemId: cartItem.menuItemId,
      name: cartItem.menuItem.name,
      price: cartItem.menuItem.price,
      quantity: cartItem.quantity,
    }));

    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const deliveryFee = subtotal < 250 ? 49 : 0;
    const platformFee = 7;
    const totalAmount = subtotal + deliveryFee + platformFee;

    const distance = Number(
      (
        getDistance(
          { latitude: address.latitude, longitude: address.longitude },
          { latitude: restaurant.latitude, longitude: restaurant.longitude },
        ) / 1000
      ).toFixed(2),
    );
    const riderAmount = Math.ceil(distance) * 17;
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    const orderId = await this.dataSource.transaction(async (manager) => {
      const order = await manager.save(
        manager.create(Order, {
          userId: user.id,
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
          addressId: address.id,
          formattedAddress: address.formattedAddress,
          mobile: address.mobile,
          latitude: address.latitude,
          longitude: address.longitude,
          distance,
          subtotal,
          deliveryFee,
          platformFee,
          totalAmount,
          riderAmount,
          paymentMethod,
          expiresAt,
          items,
        }),
      );

      await manager.update(
        CartItem,
        { userId: user.id, status: true },
        { status: false },
      );

      return order.id;
    });

    return this.orderRepo.findOne({
      where: { id: orderId },
      relations: { items: true },
    });
  }
}
