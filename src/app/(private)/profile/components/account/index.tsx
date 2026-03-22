"use client";
import { User } from "@/domains/user/types";
import { ChangePassword } from "./change-password";
import { DeleteAccount } from "./delete";

export function Account({ user }: { user: User }) {
  return (
    <div className="flex flex-col gap-6">
      <ChangePassword user={user} />
      <DeleteAccount user={user} />
    </div>
  );
}
