import amqp from "amqplib"

let channel: amqp.Channel;

export const connectRabbitMQ = async() => {
    try {
        const connection = await amqp.connect({
            protocol: "amqp",
            hostname: "localhost",
            port: 5672,
            username: "admin",
            password: "12345"
        })

        channel = await connection.createChannel();
        console.log("✅ Connected to RabbitMQ");

    } catch (error) {
        console.log("❌ Connection Failed:", error);
    }
};

export const publishToQueue = async ( queueName: string, message: any) =>
 {
    if (!channel) {
        console.error("RabbitMQ channel is not initialized....");
        return;
    }
    await channel.assertQueue(queueName, {durable: true});

    channel.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), {
        persistent: true,
    });
};

export const invlaidateCacheJob = async(cacheKeys: string[]) => {
    try {
        const message = {
            action: "InvlaidCache", 
            keys: cacheKeys,
        }

        await publishToQueue("cache-invalidation", message)

        console.log("✅ Cache invalidation job published to RabbitMQ");


    } catch (error) {
        console.error("❌ Failed to connect RabbitMQ: ", error);
    }
};

