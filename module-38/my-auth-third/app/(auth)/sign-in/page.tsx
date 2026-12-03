"use client";

import { signIn } from "@/lib/auth-client";
import { Button, InputGroup, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";

import { Eye, EyeSlash } from "@gravity-ui/icons";
import { useState } from "react";
const SingInPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    // Convert FormData to object
    const data = Object.fromEntries(formData.entries());

    const { data: resData, error } = await signIn.email({
      email: String(data.email),
      password: String(data.password),
      rememberMe: true,
      callbackURL: '/',
    });

    // console.log(resData, error);

    const signIn = async () => {
      const data = await signIn.social({
        provider: "google",
      });
    };


  };

  return (

    <Form
      className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-2xl border border-default-200 bg-content1 p-5 shadow-xl sm:p-8"
      onSubmit={onSubmit}
    >
      {/* Header */}
      <div className="mb-2 space-y-2 text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Welcome Back
        </h2>
        <p className="text-sm text-default-500">
          Sign in to continue to your account.
        </p>
      </div>

      {/* Email */}
      <TextField
        isRequired
        name="email"
        type="email"
        className="flex flex-col gap-2"
        validate={(value) => {
          if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
            return "Please enter a valid email address";
          }
          return null;
        }}
      >
        <Label className="text-sm font-semibold">
          Email Address
        </Label>
        <Input
          className="w-full rounded-xl"
          placeholder="john@example.com"
        />
        <FieldError />
      </TextField>

      {/* Password */}
      <TextField
        isRequired
        minLength={8}
        name="password"
        className="flex flex-col gap-2"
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
        <Label className="text-sm font-semibold">
          Password
        </Label>

        <InputGroup className="w-full">
          <InputGroup.Input
            className="w-full rounded-xl"
            type={isVisible ? "text" : "password"}
            placeholder="Enter your password"
          />

          <InputGroup.Suffix className="pe-1">
            <Button
              isIconOnly
              aria-label={isVisible ? "Hide password" : "Show password"}
              size="sm"
              variant="ghost"
              onPress={() => setIsVisible(!isVisible)}
            >
              {isVisible ? (
                <Eye className="size-4" />
              ) : (
                <EyeSlash className="size-4" />
              )}
            </Button>
          </InputGroup.Suffix>
        </InputGroup>

        <Description className="text-xs text-default-500">
          Enter your password (minimum 8 characters).
        </Description>

        <FieldError />
      </TextField>

      {/* Forgot Password */}
      <div className="flex justify-end">
        <a
          href="/forgot-password"
          className="text-sm font-medium text-primary hover:underline"
        >
          Forgot password?
        </a>
      </div>

      {/* Actions */}
      <div className="mt-1 flex flex-col gap-3 sm:flex-row">
        <Button
          type="submit"
          className="w-full rounded-xl font-semibold sm:flex-1"
        >
          Sign In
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
        onPress={async() => {
          await signIn.social({
            provider:"google",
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
      <p className="pt-2 text-center text-sm text-default-500">
        Don&apos;t have an account?{" "}
        <a
          href="/sign-up"
          className="font-semibold text-primary hover:underline"
        >
          Create account
        </a>
      </p>
    </Form>

  );
}

export default SingInPage;
