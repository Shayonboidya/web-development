"use client";
import { requestPasswordReset } from "@/lib/auth-client";
import { Check, } from "@gravity-ui/icons";
import { Button, FieldError, Form, Input, Label, TextField, toast } from "@heroui/react";
import { string } from "better-auth";


const ForgatePasswordPage = () => {

    const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {

            const formData = new FormData(e.currentTarget);
            const data = Object.fromEntries(formData.entries());
            const { data: resData, error } = await requestPasswordReset({
                email: data.email as string,
                redirectTo: '/reset-password',
            })
            if (resData) {
                toast.success(resData.message);
            }
            if (error) {
                toast.danger(error.message);
            }
        } catch (error) {
            toast.danger(error instanceof Error ? error.message : String(error));

        }
    };

    return (
        <div>
            <Form
                className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-2xl border border-default-200 bg-content1 p-5 shadow-xl sm:p-8"
                onSubmit={onSubmit}
            >
                {/* Header */}
                <div className="mb-2 flex flex-col gap-2 text-center">
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        Forgate password
                    </h1>
                </div>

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

                {/* Submit */}
                <Button
                    type="submit"
                    className="mt-2 w-full font-semibold"
                    variant="primary"
                    size="lg"
                >
                    <Check className="size-5" />
                    send mail
                </Button>
            </Form>
        </div>
    );
};

export default ForgatePasswordPage;