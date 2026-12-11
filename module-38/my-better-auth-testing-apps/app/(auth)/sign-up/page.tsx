"use client";

import SocialProvider from "@/app/Component/SocialProvider";
import { signIn, signUp } from "@/lib/auth-client";
import { Check, Eye, EyeSlash } from "@gravity-ui/icons";
import { Button, Description, FieldError, Form, Input, InputGroup, Label, TextField } from "@heroui/react";
import { useState } from "react";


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
                    placeholder="Shayon"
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
                    placeholder="shayon@gmail.com"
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

           <SocialProvider></SocialProvider>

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