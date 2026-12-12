import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/lib/content/types";

interface SiteFooterProps {
  content: SiteContent;
}

export function SiteFooter({ content }: SiteFooterProps) {
  const { profile, nav, footer } = content;

  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src={profile.iconPath}
                alt={profile.name}
                width={28}
                height={28}
                className="h-7 w-7 rounded-md"
              />
              <span className="text-base font-bold text-foreground">
                {profile.name}
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {footer.tagline}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-foreground">
              {footer.linksTitle}
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              {nav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[28px] items-center text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-foreground">
              {footer.officialTitle}
            </h2>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              <li>
                <a
                  href={profile.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[28px] items-center hover:text-foreground"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href={profile.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[28px] items-center hover:text-foreground"
                >
                  GitHub Releases
                </a>
              </li>
              <li>
                <a
                  href={profile.issuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[28px] items-center hover:text-foreground"
                >
                  GitHub Issues
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.supportEmail}`}
                  className="inline-flex min-h-[28px] items-center hover:text-foreground"
                >
                  {profile.supportEmail}
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  className="inline-flex min-h-[28px] items-center hover:text-foreground"
                >
                  llms.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
