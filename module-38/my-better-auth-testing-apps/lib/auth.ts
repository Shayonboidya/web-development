import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
// import { sendEmail } from "./email";

import dns from 'node:dns/promises';
import { Resend } from "resend";
dns.setServers(["8.8.4.4", "8.8.8.8"]);


const mongoUrl = process.env.MONGODB_BASE_URL;
if (!mongoUrl) {
    throw new Error("MONGODB_BASE_URL environment variable is required");
}

const client = new MongoClient(mongoUrl);

const db = client.db("monogdb-testing-apps-user-data");

const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
        // sendResetPassword: ({ user, url }) => {
        //     void resend.emails.send({
        //         from: 'Acme <onboarding@example.com>',
        //         to: user.email,
        //         subject: 'Reset your password',
        //         html: `Click <a href="${url}">here</a> to reset your password.`,
        //     });
        // },
    },
    emailVerification: {
        sendVerificationEmail: async ({ user, url }) => {
            void resend.emails.send({
                from: "Acme <onboarding@resend.dev>",
                to: user.email,
                subject: "Verify your email address",
                html: `Click <a href="${url}">here</a> to verify your email.`,
            });
        },
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        expiresIn: 3600 // 1 hour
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