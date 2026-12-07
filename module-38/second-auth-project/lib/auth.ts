import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import * as dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoUrl = process.env.MONGO_DB_BASE_URL;
if (!mongoUrl) {
    throw new Error("MONGO_DB_BASE_URL is not set");
}
const client = new MongoClient(mongoUrl);
const db = client.db();

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    database: mongodbAdapter(db, {
        client
    })
})