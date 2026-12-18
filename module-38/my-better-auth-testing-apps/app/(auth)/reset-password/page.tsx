"use client"
import { Suspense } from "react";
import ResetPasswordForm from "./reset-password-form";

const ResetPasswordPage = () => {
    return (

        <Suspense fallback={<p>loading...</p>}>
            <ResetPasswordForm></ResetPasswordForm>
        </Suspense>

    );
};

export default ResetPasswordPage;