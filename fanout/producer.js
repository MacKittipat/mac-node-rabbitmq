const amqp = require("amqplib");

async function sendBroadcast() {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "x_fanout";
    const message = "System Event Occurred";

    // Create fanout exchange
    await channel.assertExchange(exchange, "fanout", {
      durable: true
    });

    // Publish message (routing key ignored in fanout)
    channel.publish(exchange, "", Buffer.from(message));

    console.log("Broadcast message:", message);

    setTimeout(() => {
      connection.close();
      process.exit(0);
    }, 500);

  } catch (error) {
    console.error(error);
  }
}

sendBroadcast();