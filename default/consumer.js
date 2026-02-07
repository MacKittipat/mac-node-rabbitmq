const amqp = require("amqplib");

async function receive() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "q_x_default"; // Queue for Default Exchange

  await channel.assertQueue(queue, { durable: true });

  console.log("Waiting for messages...");

  channel.consume(queue, (msg) => {
    console.log(msg.content.toString());
    channel.ack(msg);
  });
}

receive();