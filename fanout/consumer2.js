const amqp = require("amqplib");

async function startAnalyticsService() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const exchange = "x_fanout";

  await channel.assertExchange(exchange, "fanout", { durable: true });

  const q = await channel.assertQueue("q_fanout_2", { durable: true });

  await channel.bindQueue(q.queue, exchange, "");

  console.log("Analytics service waiting for messages...");

  channel.consume(q.queue, (msg) => {
    if (msg) {
      console.log("Analytics Received:", msg.content.toString());
      channel.ack(msg);
    }
  });
}

startAnalyticsService();