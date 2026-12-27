import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, icons } from "@/components/icon";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/** The link above a page's title. */
export function BackLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center gap-2 self-start font-semibold text-primary underline decoration-1 underline-offset-4 hover:text-primary-hover hover:decoration-2"
    >
      <Icon path={icons.back} />
      {children}
    </Link>
  );
}

/** Header, back link and footer around any page but the homepage. */
export function PageShell({
  back = <BackLink href="/">All tools</BackLink>,
  children,
}: {
  back?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="gutter flex flex-1 flex-col pt-4 pb-6">
        {back}
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
