import { MongoClient } from "mongodb";

const uri = process.env.mongodb_uri;

if (!uri) {
  throw new Error("Please add mongodb_uri to .env.local");
}

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export default clientPromise;

export async function getUsersCollection() {
  const client = await clientPromise;
  return client.db("masinacnet").collection("users");
}
