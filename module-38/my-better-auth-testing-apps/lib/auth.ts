import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

import dns from 'node:dns/promises';
dns.setServers(["8.8.4.4", "8.8.8.8"]);


const mongoUrl = process.env.MONGODB_BASE_URL;
if (!mongoUrl) {
  throw new Error("MONGODB_BASE_URL environment variable is required");
}

const client = new MongoClient(mongoUrl);

const db = client.db("monogdb-testing-apps-user-data");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  database: mongodbAdapter(db, {
    client,
  }),
});