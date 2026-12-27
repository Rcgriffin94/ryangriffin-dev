import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="gutter pt-6 pb-8 text-base text-muted">
      {site.footer}
    </footer>
  );
}
