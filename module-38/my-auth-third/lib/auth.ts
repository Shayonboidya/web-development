import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import dns from "node:dns/promises";
// import { sendEmail } from "./email";
dns.setServers(["1.1.1.1", "8.8.8.8"]);


const client = new MongoClient(process.env.BETTER_AUTH_DB_URL ?? "");
const db = client.db("user-data-db");

export const auth = betterAuth({
    emailAndPassword: {
        // requireEmailVerification: true,
        enabled: true,
    },
    database: mongodbAdapter(db, {
        client,
    }),
    baseURL: process.env.BETTER_AUTH_URL, 
    socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
    },

    // emailVerification: {
    //     sendVerificationEmail: async ({ user, url, token }, request) => {
    //         void sendEmail({
    //             to: user.email,
    //             subject: "Verify your email address",
    //             text: `Click the link to verify your email: ${url}`,
    //         });
    //     },
    // },
});
