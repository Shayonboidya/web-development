"use client"
import React from 'react';
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { signIn, signUp } from '@/lib/auth-client';
const SignUpPage = () => {
    const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        const { data: resData, error } = await signUp.email({
            name: String(data.name),
            email: String(data.email),
            password: String(data.password),
            callbackURL: "/sign-in",
        });

        // console.log(resData, error);
    };
    return (
        <Form
            className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-2xl border border-default-200 bg-content1 p-5 shadow-lg sm:p-8"
            onSubmit={onSubmit}
        >
            {/* Form Header */}
            <div className="space-y-2 text-center">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Create an Account
                </h2>
                <p className="text-sm text-default-500">
                    Enter your details to get started.
                </p>
            </div>

            {/* Name */}
            <TextField
                isRequired
                name="name"
                validate={(value) => {
                    if (value.trim().length < 3) {
                        return "Name must be at least 3 characters";
                    }
                    return null;
                }}
                className="flex flex-col gap-1.5"
            >
                <Label className="text-sm font-semibold">Full Name</Label>
                <Input
                    placeholder="John Doe"
                    className="w-full rounded-xl"
                />
                <FieldError />
            </TextField>

            {/* Email */}
            <TextField
                isRequired
                name="email"
                type="email"
                validate={(value) => {
                    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                        return "Please enter a valid email address";
                    }
                    return null;
                }}
                className="flex flex-col gap-1.5"
            >
                <Label className="text-sm font-semibold">Email Address</Label>
                <Input
                    placeholder="john@example.com"
                    className="w-full rounded-xl"
                />
                <FieldError />
            </TextField>

            {/* Password */}
            <TextField
                isRequired
                minLength={8}
                name="password"
                type="password"
                validate={(value) => {
                    if (value.length < 8) {
                        return "Password must be at least 8 characters";
                    }
                    if (!/[A-Z]/.test(value)) {
                        return "Password must contain at least one uppercase letter";
                    }
                    if (!/[0-9]/.test(value)) {
                        return "Password must contain at least one number";
                    }
                    return null;
                }}
                className="flex flex-col gap-1.5"
            >
                <Label className="text-sm font-semibold">Password</Label>
                <Input
                    placeholder="Enter your password"
                    className="w-full rounded-xl"
                />
                <Description className="text-xs text-default-500">
                    Minimum 8 characters, including 1 uppercase letter and 1 number.
                </Description>
                <FieldError />
            </TextField>


            {/* Buttons */}
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <Button
                    type="submit"
                    className="w-full rounded-xl font-semibold sm:flex-1"
                >
                    Create Account
                </Button>

                <Button
                    type="reset"
                    variant="secondary"
                    className="w-full rounded-xl sm:w-auto"
                >
                    Reset
                </Button>
            </div>


            {/* Divider */}
            <div className="relative flex items-center">
                <div className="flex-grow border-t border-default-200" />
                <span className="mx-4 text-xs text-default-400">
                    OR CONTINUE WITH
                </span>
                <div className="flex-grow border-t border-default-200" />
            </div>
            {/* Google Login */}
            <Button
                type="button"
                variant="secondary"
                className="w-full rounded-xl border border-default-200 bg-white font-semibold text-black hover:bg-gray-100"
                onPress={async () => {
                    await signIn.social({
                        provider: "google",
                    })
                }}
            >
                <svg
                    className="h-5 w-5"
                    viewBox="0 0 48 48"
                    aria-hidden="true"
                >
                    <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                    />
                    <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.73 7.18l7.66 5.95c4.47-4.13 7.11-10.2 7.11-17.6Z"
                    />
                    <path
                        fill="#FBBC05"
                        d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z"
                    />
                    <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.87-5.85l-7.66-5.95c-2.13 1.43-4.85 2.27-8.21 2.27-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"
                    />
                </svg>

                Continue with Google
            </Button>

            {/* Footer */}
            <p className="text-center text-xs text-default-500">
                By creating an account, you agree to our Terms of Service.
            </p>
        </Form>


    );
};

export default SignUpPage;