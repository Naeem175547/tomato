import amqp from "amqplib";

export const PAYMENT_QUEUE = "payment_events";

const connection = await amqp.connect(process.env.RABBITMQ_URL as string);

export const channel = await connection.createChannel();

await channel.assertQueue(PAYMENT_QUEUE, { durable: true });

console.log("Connected to RabbitMQ");
