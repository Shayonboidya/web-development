import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";


const mongoUrl = process.env.MONGO_BD_URL;
if (!mongoUrl) {
    throw new Error("MONGO_BD_URL environment variable is required");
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