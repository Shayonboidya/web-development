"use client";

import { signIn, signUp } from "@/lib/auth-client";
import { Check, Eye, EyeSlash } from "@gravity-ui/icons";
import { Button, Description, FieldError, Form, Input, InputGroup, Label, TextField } from "@heroui/react";
import { useState } from "react";

const GoogleIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path
            fill="#4285F4"
            d="M21.35 12.22c0-.71-.06-1.39-.18-2.04H12v3.86h5.24a4.48 4.48 0 0 1-1.94 2.94v3.02h3.14c1.84-1.7 2.91-4.2 2.91-7.78Z"
        />
        <path
            fill="#34A853"
            d="M12 21.98c2.62 0 4.82-.87 6.43-2.36l-3.14-3.02c-.87.58-1.98.93-3.29.93-2.54 0-4.69-1.72-5.46-4.03H3.3v3.12A9.75 9.75 0 0 0 12 21.98Z"
        />
        <path
            fill="#FBBC05"
            d="M6.54 13.5A5.86 5.86 0 0 1 6.23 12c0-.52.1-1.02.31-1.5V7.38H3.3A9.75 9.75 0 0 0 2.25 12c0 1.58.38 3.08 1.05 4.62l3.24-3.12Z"
        />
        <path
            fill="#EA4335"
            d="M12 6.47c1.43 0 2.71.49 3.72 1.46l2.79-2.79A9.37 9.37 0 0 0 12 2.02a9.75 9.75 0 0 0-8.7 5.36l3.24 3.12C7.31 8.19 9.46 6.47 12 6.47Z"
        />
    </svg>
);

const SignUpPage = () => {

    const [isVisible, setIsVisible] = useState(false);
    const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        await signUp.email({
            name: data.name as string,
            email: data.email as string,
            password: data.password as string,
            callbackURL: "/",
            // rememberMe: true,
        });
    };

    return (

        <Form
            className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-2xl border border-default-200 bg-content1 p-5 shadow-xl sm:p-8"
            onSubmit={onSubmit}
        >
            {/* Header */}
            <div className="mb-2 flex flex-col gap-2 text-center">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Create an account
                </h1>
                <p className="text-sm text-default-500">
                    Join us today! Enter your details to get started.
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
            >
                <Label className="font-medium">Full Name</Label>
                <Input
                    className="w-full"
                    placeholder="John Doe"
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
            >
                <Label className="font-medium">Email Address</Label>
                <Input
                    className="w-full"
                    placeholder="john@example.com"
                />
                <FieldError />
            </TextField>

            {/* Password */}
            <TextField
                name="password"
                isRequired
                minLength={8}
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
            >
                <Label className="font-medium">Password</Label>

                <InputGroup className="w-full">
                    <InputGroup.Input
                        type={isVisible ? "text" : "password"}
                        placeholder="Create a strong password"
                    />

                    <InputGroup.Suffix className="pe-1">
                        <Button
                            isIconOnly
                            type="button"
                            aria-label={isVisible ? "Hide password" : "Show password"}
                            size="sm"
                            variant="ghost"
                            onPress={() => setIsVisible(!isVisible)}
                        >
                            {isVisible
                                ? <Eye className="size-4" />
                                : <EyeSlash className="size-4" />
                            }
                        </Button>
                    </InputGroup.Suffix>
                </InputGroup>

                <Description>
                    At least 8 characters, 1 uppercase letter and 1 number.
                </Description>
                <FieldError />
            </TextField>

            {/* Submit */}
            <Button
                type="submit"
                className="mt-2 w-full font-semibold"
                color="primary"
                size="lg"
            >
                <Check className="size-5" />
                Create Account
            </Button>

            {/* Divider */}
            <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-default-200" />
                <span className="text-xs font-medium text-default-400">
                    OR CONTINUE WITH
                </span>
                <div className="h-px flex-1 bg-default-200" />
            </div>

            {/* Google Login */}
            <Button
                type="button"
                className="w-full font-medium"
                variant="outline"
                size="lg"
                onPress={() =>
                    signIn.social({
                        provider: "google",
                        callbackURL: "/dashboard",
                    })
                }
            >
                <GoogleIcon className="size-5" />
                Continue with Google
            </Button>

            {/* Footer */}
            <p className="text-center text-sm text-default-500">
                Already have an account?{" "}
                <a
                    href="/sign-in"
                    className="font-semibold text-primary hover:underline"
                >
                    Sign in
                </a>
            </p>
        </Form>

    );
}

export default SignUpPage;