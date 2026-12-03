"use client";

import { Dialog } from "@base-ui/react/dialog";
import { CameraIcon, PencilIcon, XIcon } from "lucide-react";
import {
  startTransition,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type RefObject,
} from "react";
import { toast } from "sonner";

import { greenPill } from "@/components/christmas/pill";
import { useFocusFirstError } from "@/hooks/use-focus-first-error";
import { cn } from "@/lib/utils";

import { updateProfile, type ProfileFormState } from "../actions";
import { AVATAR_TYPES, PROFILE_LIMITS } from "../options";
import { ProfileAvatar } from "./profile-avatar";

type Profile = {
  displayName: string;
  location: string | null;
  bio: string | null;
  avatarUrl: string | null;
};

/** The profile photo with its pencil button, the Edit Profile button, and the form they open. */
export function ProfileEditor({ profile }: { profile: Profile }) {
  const [open, setOpen] = useState(false);
  // A fresh form, without the last attempt's errors, each time the editor opens.
  const [session, setSession] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  function openEditor(choosePhoto: boolean) {
    setSession((n) => n + 1);
    setOpen(true);
    // Wait for the dialog to mount before opening the file picker.
    if (choosePhoto) requestAnimationFrame(() => fileRef.current?.click());
  }

  return (
    <>
      <div className="relative">
        <ProfileAvatar
          name={profile.displayName}
          url={profile.avatarUrl}
          className="size-32 sm:size-40 md:size-32 xl:size-40"
        />
        <button
          type="button"
          onClick={() => openEditor(true)}
          aria-label="Change your photo"
          className="absolute right-1 bottom-1 grid size-10 place-items-center rounded-full bg-festive-green text-white shadow-md ring-4 ring-white outline-none hover:brightness-110 focus-visible:ring-festive-gold sm:right-2 sm:bottom-2"
        >
          <PencilIcon aria-hidden className="size-4" />
        </button>
      </div>
      <button
        type="button"
        onClick={() => openEditor(false)}
        className={greenPill("lg", "mt-4 w-full max-w-44")}
      >
        <PencilIcon aria-hidden className="size-4" /> Edit Profile
      </button>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[30rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl bg-background p-6 shadow-2xl ring-1 ring-black/10 transition-[scale,opacity] duration-150 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 dark:ring-white/10">
            <Dialog.Close
              aria-label="Close"
              className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/10 outline-none hover:bg-festive-green/10 focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-white/10"
            >
              <XIcon aria-hidden className="size-4" />
            </Dialog.Close>
            <Dialog.Title className="text-2xl font-bold">
              Edit Profile
            </Dialog.Title>
            <Dialog.Description className="mt-1 text-sm text-foreground/75">
              Your name and photo appear on leaderboards and in your Secret
              Santa groups.
            </Dialog.Description>

            <EditForm
              key={session}
              profile={profile}
              fileRef={fileRef}
              onSaved={() => setOpen(false)}
            />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

type FormState = ProfileFormState & { submittedAt?: number };

type EditFormProps = {
  profile: Profile;
  fileRef: RefObject<HTMLInputElement | null>;
  onSaved: () => void;
};

function EditForm({ profile, fileRef, onSaved }: EditFormProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [state, formAction, pending] = useActionState(
    async (previous: FormState, formData: FormData): Promise<FormState> => {
      const result = await updateProfile(previous, formData);
      if (result.status === "saved") {
        toast.success("Your profile has been saved.");
        onSaved();
      }
      return { ...result, submittedAt: Date.now() };
    },
    { status: "idle" } as FormState,
  );

  // Free the photo preview's memory when it's replaced or the form goes away.
  useEffect(
    () => () => void (preview && URL.revokeObjectURL(preview)),
    [preview],
  );

  const formRef = useFocusFirstError(state.submittedAt);
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};

  return (
    <form
      ref={formRef}
      className="mt-5 space-y-4"
      noValidate
      onSubmit={(event) => {
        // Submitting by hand keeps what was typed if the server finds a mistake.
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
    >
      <div className="flex items-center gap-4">
        <ProfileAvatar
          name={profile.displayName}
          url={preview ?? profile.avatarUrl}
          className="size-20"
        />
        <div>
          <label
            className={cn(
              greenPill("md"),
              "cursor-pointer has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
            )}
          >
            <CameraIcon aria-hidden className="size-4" /> Choose a photo
            <input
              ref={fileRef}
              type="file"
              name="avatar"
              accept={AVATAR_TYPES.join(",")}
              aria-invalid={errors.avatar ? true : undefined}
              aria-describedby="avatar-hint"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                setPreview(file ? URL.createObjectURL(file) : null);
              }}
            />
          </label>
          <p
            id="avatar-hint"
            className={cn(
              "mt-1.5 text-xs",
              errors.avatar ? "text-destructive" : "text-foreground/70",
            )}
          >
            {errors.avatar ?? "PNG, JPEG or WebP, up to 2 MB."}
          </p>
        </div>
      </div>

      <Field
        label="Name"
        name="displayName"
        defaultValue={profile.displayName}
        maxLength={PROFILE_LIMITS.displayName}
        required
        autoComplete="nickname"
        error={errors.displayName}
      />
      <Field
        label="Location"
        name="location"
        defaultValue={profile.location ?? ""}
        maxLength={PROFILE_LIMITS.location}
        placeholder="e.g. Birmingham, UK"
        autoComplete="address-level2"
        error={errors.location}
        hint="Optional"
      />
      <Field
        label="About you"
        name="bio"
        defaultValue={profile.bio ?? ""}
        maxLength={PROFILE_LIMITS.bio}
        multiline
        error={errors.bio}
        hint="Optional"
      />

      {state.status === "error" && !Object.values(errors).some(Boolean) && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 px-4 py-2 text-sm text-red-800 dark:bg-red-950/40 dark:text-red-200"
        >
          {state.message}
        </p>
      )}

      <div className="flex justify-end gap-2 pt-1">
        <Dialog.Close className="h-10 rounded-full px-5 text-sm font-semibold outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50">
          Cancel
        </Dialog.Close>
        <button
          type="submit"
          disabled={pending}
          className={greenPill("md", "h-10 px-6")}
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  defaultValue: string;
  maxLength: number;
  error?: string;
  hint?: string;
  multiline?: boolean;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
};

const fieldClass =
  "w-full rounded-xl border border-input bg-white px-4 py-2.5 text-base outline-none transition-shadow placeholder:text-muted-foreground focus:border-festive-green focus:ring-3 focus:ring-festive-green/20 aria-invalid:border-destructive aria-invalid:ring-destructive/15 dark:bg-white/5";

function Field({ label, error, hint, multiline, ...props }: FieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const shared = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error || hint ? messageId : undefined,
    className: fieldClass,
    ...props,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {multiline ? (
        <textarea rows={3} {...shared} className={cn(fieldClass, "resize-y")} />
      ) : (
        <input type="text" {...shared} />
      )}
      {(error || hint) && (
        <p
          id={messageId}
          className={cn(
            "mt-1 text-xs",
            error ? "text-destructive" : "text-foreground/70",
          )}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
