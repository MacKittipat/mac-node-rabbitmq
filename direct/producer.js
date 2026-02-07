const amqp = require("amqplib");

async function sendMessage() {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "x_direct";

    // Get routing key from command line
    const routingKey = "info";
    const message = "Hello Direct Exchange";

    // Create exchange
    await channel.assertExchange(exchange, "direct", {
      durable: true,
    });

    // Publish message
    channel.publish(exchange, routingKey, Buffer.from(message));

    console.log(`Sent [${routingKey}] : ${message}`);

    setTimeout(() => {
      connection.close();
      process.exit(0);
    }, 500);

  } catch (error) {
    console.error(error);
  }
}

sendMessage();