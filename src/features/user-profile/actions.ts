"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

import { AVATAR_TYPES, PROFILE_LIMITS } from "./options";

export type ProfileFormState =
  | { status: "idle" }
  | { status: "saved" }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<"displayName" | "location" | "bio" | "avatar", string>> };

const optionalText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} can be at most ${max} characters.`)
    .transform((value) => value || null);

const profileSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(PROFILE_LIMITS.displayName, `Your name can be at most ${PROFILE_LIMITS.displayName} characters.`),
  location: optionalText(PROFILE_LIMITS.location, "Location"),
  bio: optionalText(PROFILE_LIMITS.bio, "About you"),
});

const EXTENSIONS: Record<(typeof AVATAR_TYPES)[number], string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };

/** Saves the Edit Profile form: name, location, about and an optional new photo. */
export async function updateProfile(_: ProfileFormState, formData: FormData): Promise<ProfileFormState> {
  const parsed = profileSchema.safeParse({
    displayName: formData.get("displayName") ?? "",
    location: formData.get("location") ?? "",
    bio: formData.get("bio") ?? "",
  });
  if (!parsed.success) {
    const errors = z.flattenError(parsed.error).fieldErrors;
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: { displayName: errors.displayName?.[0], location: errors.location?.[0], bio: errors.bio?.[0] },
    };
  }

  const avatar = formData.get("avatar");
  const hasAvatar = avatar instanceof File && avatar.size > 0;
  if (hasAvatar) {
    if (!(AVATAR_TYPES as readonly string[]).includes(avatar.type)) {
      return { status: "error", message: "Please check your photo.", fieldErrors: { avatar: "Choose a PNG, JPEG or WebP picture." } };
    }
    if (avatar.size > PROFILE_LIMITS.avatarBytes) {
      return { status: "error", message: "Please check your photo.", fieldErrors: { avatar: "Your photo can be at most 2 MB." } };
    }
  }

  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Profiles can't be saved until Supabase is connected." };
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) return { status: "error", message: "Your session has ended. Please sign in again." };

  let avatarUrl: string | undefined;
  if (hasAvatar) {
    // A new file name each time, so browsers and the CDN don't keep showing the old photo.
    const path = `${userId}/avatar-${Date.now()}.${EXTENSIONS[avatar.type as keyof typeof EXTENSIONS]}`;
    const upload = await supabase.storage.from("avatars").upload(path, avatar, { contentType: avatar.type });
    if (upload.error) {
      console.error("Avatar upload failed", upload.error);
      return { status: "error", message: "We couldn't upload your photo. Please try again." };
    }
    avatarUrl = supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl;
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: parsed.data.displayName,
      location: parsed.data.location,
      bio: parsed.data.bio,
      ...(avatarUrl ? { avatar_url: avatarUrl } : {}),
    })
    .eq("id", userId);
  if (error) {
    console.error("Profile update failed", error);
    return { status: "error", message: "We couldn't save your profile. Please try again." };
  }

  // The header shows the name and photo on every page.
  revalidatePath("/", "layout");
  return { status: "saved" };
}
