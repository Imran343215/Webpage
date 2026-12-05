import { MongoClient } from "mongodb";

let clientPromise = globalThis.mongoClientPromise;

export default function getMongoClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing MONGODB_URI environment variable");

  if (!clientPromise) {
    const connection = new MongoClient(uri).connect();
    const pending = connection.catch((error) => {
      if (clientPromise === pending) clientPromise = undefined;
      if (globalThis.mongoClientPromise === pending) {
        globalThis.mongoClientPromise = undefined;
      }
      throw error;
    });
    clientPromise = pending;
    if (process.env.NODE_ENV !== "production") globalThis.mongoClientPromise = clientPromise;
  }

  return clientPromise;
}
