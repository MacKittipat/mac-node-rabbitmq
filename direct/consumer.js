const amqp = require("amqplib");

async function consumeInfo() {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "x_direct";
    const queue = "q_info";
    const routingKey = "info";

    await channel.assertExchange(exchange, "direct", {
      durable: true,
    });

    await channel.assertQueue(queue, { durable: true });

    await channel.bindQueue(queue, exchange, routingKey);

    console.log("Waiting for INFO logs...");

    channel.consume(queue, (msg) => {
      if (msg !== null) {
        console.log("INFO:", msg.content.toString());
        channel.ack(msg);
      }
    });

  } catch (error) {
    console.error(error);
  }
}

consumeInfo();