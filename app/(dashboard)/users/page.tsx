"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

import { AppButton } from "@/components/shared/app-button";
import { AppTableContainer } from "@/components/shared/app-table-container";
import { UsersTable } from "@/features/users/components/users-table";
import { Plus } from "lucide-react";

export default function UsersPage() {
  const { t } = useTranslation();

  return (
    <AppTableContainer
      title={t("users.page_title", "Users")}
      description={t("users.page_desc", "Manage your application users.")}
      action={
        <AppButton asChild className="gap-2">
          <Link href="/users/create">
            <Plus className="size-4" />
            {t("users.add_user", "Add User")}
          </Link>
        </AppButton>
      }
    >
      <UsersTable />
    </AppTableContainer>
  );
}