// testMongo.js
import { MongoClient } from "mongodb"; // or require('mongodb').MongoClient for CommonJS
const uri =
  process.env.DB_URL || "mongodb://localhost:27017/yelp-camp-maptiler";

async function test() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("Connection error:", err);
  } finally {
    await client.close();
  }
}
test();
