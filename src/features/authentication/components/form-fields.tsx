"use client";

import { EyeIcon, EyeOffIcon, type LucideIcon } from "lucide-react";
import { useId, useState } from "react";

import { cn } from "@/lib/utils";

type TextFieldProps = Omit<React.ComponentProps<"input">, "id"> & {
  label: string;
  icon: LucideIcon;
  error?: string;
  hint?: string;
};

const inputClass =
  "h-13 w-full rounded-full border border-input bg-white pr-5 pl-13 text-base outline-none transition-shadow placeholder:text-muted-foreground focus:border-festive-green focus:ring-3 focus:ring-festive-green/20 aria-invalid:border-destructive aria-invalid:ring-destructive/15 dark:bg-white/5";

/** Rounded input with an icon on the left; the label is visually hidden like the design. */
export function TextField({ label, icon: Icon, error, hint, className, ...props }: TextFieldProps) {
  const id = useId();
  const messageId = `${id}-message`;

  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <Icon aria-hidden className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-foreground/70" />
        <input
          id={id}
          placeholder={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? messageId : undefined}
          className={inputClass}
          {...props}
        />
      </div>
      <FieldMessage id={messageId} error={error} hint={hint} />
    </div>
  );
}

type PasswordFieldProps = Omit<TextFieldProps, "type">;

export function PasswordField({ label, icon: Icon, error, hint, className, ...props }: PasswordFieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const [visible, setVisible] = useState(false);

  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <Icon aria-hidden className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-foreground/70" />
        <input
          id={id}
          type={visible ? "text" : "password"}
          placeholder={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? messageId : undefined}
          className={cn(inputClass, "pr-13")}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute top-1/2 right-3 grid size-9 -translate-y-1/2 place-items-center rounded-full text-foreground/70 hover:bg-muted hover:text-foreground"
        >
          {visible ? <EyeIcon className="size-5" /> : <EyeOffIcon className="size-5" />}
        </button>
      </div>
      <FieldMessage id={messageId} error={error} hint={hint} />
    </div>
  );
}

function FieldMessage({ id, error, hint }: { id: string; error?: string; hint?: string }) {
  if (!error && !hint) return null;
  return (
    <p id={id} className={cn("mt-1.5 px-5 text-xs", error ? "text-destructive" : "text-muted-foreground")}>
      {error ?? hint}
    </p>
  );
}

/** Success or error banner at the top of a form. */
export function FormAlert({ status, message }: { status: "success" | "error"; message: string }) {
  return (
    <p
      role={status === "error" ? "alert" : "status"}
      className={cn(
        "rounded-2xl px-4 py-3 text-sm",
        status === "error"
          ? "bg-destructive/10 text-destructive"
          : "bg-secondary text-secondary-foreground",
      )}
    >
      {message}
    </p>
  );
}

export function SubmitButton({
  pending,
  icon: Icon,
  children,
  pendingLabel,
}: {
  pending: boolean;
  icon: LucideIcon;
  children: React.ReactNode;
  pendingLabel: string;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-festive-green text-lg font-semibold text-white shadow-[0_8px_20px_-8px] shadow-festive-green/70 transition-all outline-none hover:brightness-110 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-70"
    >
      <Icon aria-hidden className="size-6" />
      {pending ? pendingLabel : children}
    </button>
  );
}
