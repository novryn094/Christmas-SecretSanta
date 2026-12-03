import Image from "next/image";

import { AuthTabs } from "@/features/authentication/components/auth-tabs";

type AuthCardProps = {
  title: string;
  subtitle: string;
  /** Show the Sign In / Sign Up switch at the top. */
  tabs?: boolean;
  children: React.ReactNode;
};

/** The white rounded card with the holly sprig, as in the sign-in design. */
export function AuthCard({ title, subtitle, tabs = false, children }: AuthCardProps) {
  return (
    <section className="relative w-full lg:mt-2">
      <Image
        src="/images/auth/holly.webp"
        alt=""
        width={112}
        height={135}
        className="pointer-events-none absolute -top-10 [mask-image:radial-gradient(circle_at_50%_45%,black_32%,transparent_62%)] -right-6 z-10 w-20 sm:-right-9 sm:w-24"
      />
      <div className="rounded-[2rem] bg-white/95 px-5 py-7 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.25)] ring-1 ring-white sm:px-10 sm:py-9 dark:bg-card/95 dark:ring-white/10">
        {tabs ? <AuthTabs /> : null}
        <div className={tabs ? "mt-7 text-center" : "text-center"}>
          <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-1.5 text-sm text-foreground/75 sm:text-base">{subtitle}</p>
        </div>
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}
