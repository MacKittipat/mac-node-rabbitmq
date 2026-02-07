const amqp = require("amqplib");

async function send() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "q_x_default"; // Queue for Default Exchange

  await channel.assertQueue(queue, { durable: true });

  channel.sendToQueue(queue, Buffer.from("Hello World"));

  console.log("Message sent");

  await channel.close();
  await connection.close();
}

send();