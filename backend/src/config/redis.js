import { createClient } from "redis";

const redisClient = createClient({
  url: "redis://localhost:6379"
});

redisClient.on("error", (err) => {
  console.error("Redis Error:", err);
});

export const connectRedis = async () => {
  try {
    await redisClient.connect();
    console.log("Redis connected");
  } catch (error) {
    console.error("Redis connection failed:", error);
  }
};

export const clearProductCache = async () => {
  try {
    const keys = await redisClient.keys("products:*");

    if (keys.length > 0) {
      await redisClient.del(keys);
      console.log("Product cache cleared");
    }
  } catch (error) {
    console.error("Error clearing cache:", error);
  }
};

export default redisClient;