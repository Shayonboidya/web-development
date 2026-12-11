import { signIn } from '@/lib/auth-client';
import React from 'react';
import { FaDiscord, FaFacebookF, FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";


const SocialProvider = () => {
    const handelGoogleSignUp = async () => {
        await signIn.social({
            provider: "google",
            callbackURL: "/",
        })
    }
    const handelGithubSignUp = async () => {
        await signIn.social({
            provider: "github",
            callbackURL: "/",
        })
    }
    const handelDiscordSignUp = async () => {
        await signIn.social({
            provider: "discord",
            callbackURL: "/",
        })
    }
    const handelFacebookSignUp = async () => {
        await signIn.social({
            provider: "facebook",
            callbackURL: "/",
        })
    }
    return (
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">

            {/* Google */}
            <button
                type="button"
                aria-label="Sign up with Google"
                title="Google"
                onClick={handelGoogleSignUp}
                className="flex size-12 items-center justify-center rounded-xl border border-default-200 bg-content1 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#4285F4] hover:bg-[#4285F4]/5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] active:scale-95"
            >
                <FcGoogle className="size-6" />
            </button>

            {/* GitHub */}
            <button
                type="button"
                aria-label="Sign up with GitHub"
                title="GitHub"
                onClick={handelGithubSignUp}
                className="flex size-12 items-center justify-center rounded-xl border border-default-200 bg-content1 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#24292e] hover:bg-[#24292e]/5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-default-500 active:scale-95"
            >
                <FaGithub className="size-6" />
            </button>

            {/* Facebook */}
            <button
                type="button"
                aria-label="Sign up with Facebook"
                title="Facebook"
                onClick={handelFacebookSignUp}
                className="flex size-12 items-center justify-center rounded-xl border border-default-200 bg-content1 text-[#1877F2] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#1877F2] hover:bg-[#1877F2]/5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2] active:scale-95"
            >
                <FaFacebookF className="size-5" />
            </button>

            {/* Discord */}
            <button
                type="button"
                aria-label="Sign up with Discord"
                title="Discord"
                onClick={handelDiscordSignUp}
                className="flex size-12 items-center justify-center rounded-xl border border-default-200 bg-content1 text-[#5865F2] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#5865F2] hover:bg-[#5865F2]/5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5865F2] active:scale-95"
            >
                <FaDiscord className="size-6" />
            </button>

        </div>
    );
};

export default SocialProvider;