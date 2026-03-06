"use client";

import { API_ENDPOINTS } from "@/api/endpoints";
import useFetchDetails from "@/api/hooks/use-fetch-details";
import { UserForm } from "@/features/users/components/user-form";
import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";
import * as React from "react";
import { useTranslation } from "react-i18next";

export default function EditUserPage() {
  const params = useParams();
  const id = params.id as string;
  const { t } = useTranslation();

  const {
    data: userData,
    isLoading,
    error,
  } = useFetchDetails<any>({
    url: API_ENDPOINTS.USERS.BASE + "/", // Assuming detail is base + /id, verify useFetchDetails implementation logic
    // useFetchDetails logic: id !== undefined ? `${url}${String(id)}` : url
    // base is /users. if I pass id, it becomes /users/[id]. Perfect.
    // Wait, in useFetchDetails call above:
    // url: API_ENDPOINTS.USERS.BASE
    // id: id
    // That should work.
    id: id,
  });

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center gap-4 text-center">
        <h2 className="text-2xl font-bold text-destructive">
          {t("users.error_loading", "Error Loading User")}
        </h2>
        <p className="text-muted-foreground">
          {t("users.error_loading_desc", "The user details could not be retrieved. It may have been deleted or the ID is invalid.")}
        </p>
      </div>
    );
  }

  const initialData = React.useMemo(() => {
    if (!userData) return null;
    
    const translations = userData.translations as any[] | undefined;
    const enName = translations?.find(
      (t: any) => t.language_code === "en",
    )?.name;

    return {
      ...userData,
      fullName: enName || userData.name || userData.fullName || "",
    };
  }, [userData]);

  return <UserForm mode="edit" initialData={initialData} userId={id} />;
}
