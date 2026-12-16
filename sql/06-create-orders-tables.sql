USE restaurant_db;

CREATE TABLE IF NOT EXISTS orders (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  restaurantId INT NOT NULL,
  restaurantName VARCHAR(255) NOT NULL,
  addressId INT NOT NULL,
  formattedAddress VARCHAR(500) NOT NULL,
  mobile VARCHAR(15) NOT NULL,
  latitude DOUBLE NOT NULL,
  longitude DOUBLE NOT NULL,
  distance DOUBLE NOT NULL,
  subtotal INT NOT NULL,
  deliveryFee INT NOT NULL,
  platformFee INT NOT NULL,
  totalAmount INT NOT NULL,
  riderAmount INT NOT NULL,
  orderStatus ENUM('placed', 'accepted', 'preparing', 'ready_for_rider', 'rider_assigned', 'picked_up', 'delivered', 'cancelled') NOT NULL DEFAULT 'placed',
  paymentMethod ENUM('razorpay', 'stripe') NOT NULL,
  paymentStatus ENUM('pending', 'paid', 'failed') NOT NULL DEFAULT 'pending',
  expiresAt DATETIME(6) NULL,
  status BOOLEAN NOT NULL DEFAULT TRUE,
  createdAt DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX idx_orders_user (userId),
  INDEX idx_orders_restaurant (restaurantId),
  CONSTRAINT fk_orders_restaurant FOREIGN KEY (restaurantId) REFERENCES restaurants (id),
  CONSTRAINT fk_orders_address FOREIGN KEY (addressId) REFERENCES addresses (id)
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  orderId INT NOT NULL,
  menuItemId INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  price INT NOT NULL,
  quantity INT NOT NULL,
  createdAt DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_order_items_order FOREIGN KEY (orderId) REFERENCES orders (id),
  CONSTRAINT fk_order_items_menu_item FOREIGN KEY (menuItemId) REFERENCES menu_items (id)
);

DESCRIBE orders;
DESCRIBE order_items;
