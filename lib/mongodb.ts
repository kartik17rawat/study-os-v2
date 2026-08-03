import dns from "node:dns";
import mongoose from "mongoose";

// Force Node.js to use Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

const cached = global.mongooseCache || {
  conn: null,
  promise: null,
};

global.mongooseCache = cached;

export async function connectDB() {
  try {
    if (cached.conn) {
      console.log("✅ Using Cached MongoDB Connection");
      return cached.conn;
    }

    if (!cached.promise) {
      console.log("==================================");
      console.log("🚀 Connecting to MongoDB...");
      console.log("URI Exists:", !!MONGODB_URI);
      console.log(
        "URI:",
        MONGODB_URI.replace(/\/\/.*@/, "//******@")
      );

      cached.promise = mongoose.connect(MONGODB_URI!, {
        dbName: "studyos",
        maxPoolSize: 10,
      });
    }

    cached.conn = await cached.promise;

    console.log("==================================");
    console.log("✅ MongoDB Connected Successfully");
    console.log("Database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);
    console.log("==================================");

    return cached.conn;
  } catch (error) {
    console.log("==================================");
    console.error("❌ MongoDB Connection Failed");
    console.error(error);
    console.log("==================================");

    cached.promise = null;
    throw error;
  }
}