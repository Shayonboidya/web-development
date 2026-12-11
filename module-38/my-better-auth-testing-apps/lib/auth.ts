import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
// import { sendEmail } from "./email";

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

    baseURL: process.env.BETTER_AUTH_URL,
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
        },
        discord: {
            clientId: process.env.DISCORD_CLIENT_ID as string,
            clientSecret: process.env.DISCORD_CLIENT_SECRET as string,
        },
        facebook: {
            clientId: process.env.FACEBOOK_CLIENT_ID as string,
            clientSecret: process.env.FACEBOOK_CLIENT_SECRET as string,
        },
    },

    database: mongodbAdapter(db, {
        client,
    }),

    // emailVerification: {
    //   sendVerificationEmail: async ( { user, url, token }, request) => {
    //     void sendEmail({
    //       to: user.email,
    //       subject: "Verify your email address",
    //       text: `Click the link to verify your email: ${url}`,
    //     });
    //   },
    // },
});