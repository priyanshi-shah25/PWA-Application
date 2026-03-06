"use client";

import { AppButton } from "@/components/shared/app-button";
import { AppConfirmDialog } from "@/components/shared/app-confirm-dialog";
import { AppFormField } from "@/components/shared/app-form";
import { AppFormContainer } from "@/components/shared/app-form-container";
import { FormSubsection } from "@/components/shared/form-subsection";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useUserForm } from "../hooks/use-user-form";
import { UserFormProps } from "../types/user.types";

export function UserForm(props: UserFormProps) {
  const { mode } = props;
  const { form, onSubmit, handleReset, isSubmitting, router } =
    useUserForm(props);
  const { t } = useTranslation();

  return (
    <AppFormContainer
      title={mode === "add" ? t("users.create_new", "Create New User") : t("users.edit_user", "Edit User")}
      description={
        mode === "add"
          ? t("users.create_desc", "Fill in the details to create a new user in the system.")
          : t("users.edit_desc", "Update the user's information and preferences.")
      }
      formId="user-form"
      closeHref="/users"
      fullScreen={true}
      actions={
        <>
          <AppButton
            variant="ghost"
            onClick={() => router.back()}
            disabled={isSubmitting}
            className="gap-2"
          >
            <ArrowLeft className="size-4" />
            {t("common.back", "Back")}
          </AppButton>

          <AppConfirmDialog
            title={t("common.reset_form_title", "Reset Form?")}
            description={t("common.reset_form_desc", "All unsaved changes will be lost. Are you sure you want to reset the form to its initial state?")}
            onConfirm={handleReset}
            confirmText={t("common.reset_now", "Reset Now")}
            variant="destructive"
            trigger={
              <AppButton
                variant="outline"
                type="button"
                disabled={isSubmitting}
                className="gap-2"
              >
                <RotateCcw className="size-4" />
                {t("common.reset_form", "Reset Form")}
              </AppButton>
            }
          />

          <AppButton type="submit" form="user-form" isLoading={isSubmitting}>
            {mode === "add" ? t("common.create_user", "Create User") : t("common.save_changes", "Save Changes")}
          </AppButton>
        </>
      }
    >
      <form
        id="user-form"
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <div className="space-y-6">
          <FormSubsection title={t("users.basic_info", "Basic Information")} />

          <AppFormField
            control={form.control}
            name="fullName"
            label={t("users.full_name", "Full Name")}
            placeholder="John Doe"
            required
            disabled={isSubmitting}
          />

          <AppFormField
            control={form.control}
            name="email"
            label={t("users.email", "Email Address")}
            type="email"
            placeholder="john@example.com"
            required
            disabled={isSubmitting}
          />

          <AppFormField
            control={form.control}
            name="password"
            label={mode === "add" ? t("users.password", "Password") : t("users.change_password", "Change Password (Optional)")}
            type="password"
            placeholder={
              mode === "add"
                ? t("users.password_placeholder", "Enter a strong password")
                : t("users.password_placeholder_edit", "Leave blank to keep current")
            }
            required={mode === "add"}
            disabled={isSubmitting}
          />

          <AppFormField
            control={form.control}
            name="bio"
            label={t("users.bio", "Biography")}
            type="textarea"
            placeholder={t("users.bio_placeholder", "Tell us about yourself...")}
            disabled={isSubmitting}
          />

          <div className="grid grid-cols-2 gap-4">
            <AppFormField
              control={form.control}
              name="role"
              label={t("users.role", "System Role")}
              type="select"
              required
              disabled={isSubmitting}
              options={[
                { label: t("enums.roles.admin", "Admin"), value: "admin" },
                { label: t("enums.roles.editor", "Editor"), value: "editor" },
                { label: t("enums.roles.user", "User"), value: "user" },
              ]}
            />

            <AppFormField
              control={form.control}
              name="status"
              label={t("users.status", "Account Status")}
              type="select"
              required
              disabled={isSubmitting}
              options={[
                { label: t("enums.status.active", "Active"), value: "active" },
                { label: t("enums.status.inactive", "Inactive"), value: "inactive" },
                { label: t("enums.status.suspended", "Suspended"), value: "suspended" },
              ]}
            />
          </div>
        </div>

        <div className="space-y-6">
          <FormSubsection title={t("users.preferences", "Preferences & Media")} />

          <AppFormField
            control={form.control}
            name="gender"
            label={t("users.gender", "Gender")}
            type="radio"
            required
            disabled={isSubmitting}
            options={[
              { label: t("enums.gender.male", "Male"), value: "male" },
              { label: t("enums.gender.female", "Female"), value: "female" },
              { label: t("enums.gender.other", "Other"), value: "other" },
              { label: t("enums.gender.secret", "Prefer not to say"), value: "secret" },
            ]}
          />

          <AppFormField
            control={form.control}
            name="interests"
            label={t("users.interests", "Interests")}
            type="multiselect"
            placeholder={t("users.interests_placeholder", "Select multiple tags...")}
            required
            disabled={isSubmitting}
            options={[
              { label: "Technology", value: "tech" },
              { label: "Art", value: "art" },
              { label: "Science", value: "science" },
              { label: "Sports", value: "sports" },
              { label: "Music", value: "music" },
              { label: "Cooking", value: "cooking" },
            ]}
          />

          <div className="grid grid-cols-1 gap-2 pt-2">
            <AppFormField
              control={form.control}
              name="newsletter"
              label={t("users.newsletter", "Subscribe to weekly newsletter")}
              type="checkbox"
              disabled={isSubmitting}
            />

            <AppFormField
              control={form.control}
              name="notifications"
              label={t("users.notifications", "Enable push notifications")}
              type="switch"
              disabled={isSubmitting}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AppFormField
              control={form.control}
              name="avatar"
              label={t("users.avatar", "Profile Picture")}
              type="upload"
              disabled={isSubmitting}
              uploadProps={{
                type: "image",
                accept: "image/*",
                enableCrop: true,
              }}
            />

            <AppFormField
              control={form.control}
              name="introVideo"
              label={t("users.intro_video", "Intro Video")}
              type="upload"
              disabled={isSubmitting}
              uploadProps={{
                type: "video",
                accept: "video/*",
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AppFormField
              control={form.control}
              name="voiceNote"
              label={t("users.voice_note", "Voice Note")}
              type="upload"
              disabled={isSubmitting}
              uploadProps={{
                type: "audio",
                accept: "audio/*",
              }}
            />

            <AppFormField
              control={form.control}
              name="document"
              label={t("users.document", "CV / Document")}
              type="upload"
              disabled={isSubmitting}
              uploadProps={{
                type: "file",
                accept: ".pdf,.doc,.docx",
              }}
            />
          </div>
        </div>
      </form>
    </AppFormContainer>
  );
}
