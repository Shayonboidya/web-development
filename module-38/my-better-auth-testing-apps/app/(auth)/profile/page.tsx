
"use client";

import { updateUser } from "@/lib/auth-client";
import { FloppyDisk } from "@gravity-ui/icons";
import {
    Button,
    Description,
    FieldError,
    FieldGroup,
    Fieldset,
    Form,
    Input,
    Label,
    TextField,
    toast,
} from "@heroui/react";
import Link from "next/link";
import { useState } from "react";

const ProfilePage = () => {
    const [isLoading, setIsLoading] = useState(false);

    const handleUpdateUserInfo = async (
        e: React.SyntheticEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const formData = new FormData(e.currentTarget);
            const name = formData.get("name") as string;

            const { data, error } = await updateUser({
                name,
            });

            if (error) {
                toast.danger(`Update failed: ${error}`);
                return;
            }

            if (data) {
                toast.success("successfully update name");
            }
        } catch (error) {
            toast.danger(error instanceof Error ? error.message : String(error));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Form
            className="w-full max-w-96"
            onSubmit={handleUpdateUserInfo}
        >
            <Fieldset>
                <Fieldset.Legend>Profile Settings</Fieldset.Legend>

                <Description>
                    Update your profile information.
                </Description>

                <FieldGroup>
                    <TextField
                        isRequired
                        name="name"
                        validate={(value) => {
                            if (value.length < 3) {
                                return "Name must be at least 3 characters";
                            }

                            return null;
                        }}
                    >
                        <Label>Update Name</Label>
                        <Input placeholder="Shayon Boidya" />
                        <FieldError />
                    </TextField>
                </FieldGroup>

                <Fieldset.Actions>
                    <Button type="submit" isPending={isLoading}>
                        <FloppyDisk />
                        Save changes
                    </Button>

                    <Button type="reset" variant="secondary">
                        Cancel
                    </Button>
                </Fieldset.Actions>
            </Fieldset>
            <div className="flex gap-2 p-3">

            <Link href="/changePassowrd">
                <Button>
                    Change Password
                </Button>
            </Link>
            <Link href="/forgate-password">
                <Button>
                    forgate Password
                </Button>
            </Link>
            </div>
        </Form>
    );
};

export default ProfilePage;
