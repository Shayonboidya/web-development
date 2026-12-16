"use client";

import { resetPassword } from "@/lib/auth-client";
import { Check, Eye, EyeSlash } from "@gravity-ui/icons";
import { Button, Description, FieldError, Form, Label, InputGroup, TextField, toast } from "@heroui/react";
import { useState } from "react";

const ResetPasswordPage = () => {
    const [isVisible, setisVisible] = useState(false);

    const token = new URLSearchParams(window.location.search).get("token");
    if(!token){
        return "invalid";
    }

    const handelResetPassword = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const formData = new FormData(e.currentTarget);
            const data = Object.fromEntries(formData.entries());

            const { data: resData, error } = await resetPassword({
                newPassword: data.password as string,
                token,
            })

            if (resData) {
                toast.success("password change successfully");
            }
            if (error) {
                toast.danger(`Update faild: ${error.message}`);
            }
        } catch (error) {
            toast.danger(error instanceof Error ? error.message : String(error));
        }

        // console.log("change password: ",resData, error);
    };

    return (
        <Form
            className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-2xl border border-default-200 bg-content1 p-5 shadow-xl sm:p-8"
            onSubmit={handelResetPassword}
        >
            {/* Header */}
            <div className="mb-2 flex flex-col gap-2 text-center">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Reset password
                </h1>
            </div>
            {/* Password */}
            <TextField
                name="currentPassword"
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
                <Label className="font-medium">current pasword</Label>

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
                            onPress={() => setisVisible(!isVisible)}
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
                variant="primary"
                size="lg"
            >
                <Check className="size-5" />
                Reset Password
            </Button>


        </Form>

    );
};

export default ResetPasswordPage;