import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";

import dns from "node:dns/promises";
dns.setServers(["1.1.1.1","8.8.8.8"]);


if (!process.env.BETTER_AUTH_DB_URL) {
  throw new Error("BETTER_AUTH_DB_URL is missing!");
}
const client = new MongoClient(`${process.env.BETTER_AUTH_DB_URL}`);

const db = client.db("My-better-auth-db");
// console.log(client);
export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    database: mongodbAdapter(db, {
        client
    })
})