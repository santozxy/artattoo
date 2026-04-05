"use client";

import PoweredBy from "@/components/ui/powered-by";
import type { SocialLinks } from "@/domains/catalog/types";
import Link from "next/link";

interface LandingFooterProps {
  showPoweredBy: boolean;
  socialLinks: SocialLinks;
}

export function LandingFooter({ showPoweredBy, socialLinks }: LandingFooterProps) {
  const hasSocialLinks = Object.values(socialLinks).some((link) => link);

  return (
    <footer className="mt-16 border-t border-border/50 pt-8 pb-4">
      <div className="flex flex-col items-center gap-6">
        {/* Social Links */}
        {hasSocialLinks && (
          <div className="flex items-center gap-4">
            {socialLinks.instagram && (
              <SocialLink
                href={
                  socialLinks.instagram.startsWith("http")
                    ? socialLinks.instagram
                    : `https://instagram.com/${socialLinks.instagram.replace("@", "")}`
                }
                label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </SocialLink>
            )}
            {socialLinks.facebook && (
              <SocialLink
                href={
                  socialLinks.facebook.startsWith("http")
                    ? socialLinks.facebook
                    : `https://facebook.com/${socialLinks.facebook}`
                }
                label="Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </SocialLink>
            )}
            {socialLinks.tiktok && (
              <SocialLink
                href={
                  socialLinks.tiktok.startsWith("http")
                    ? socialLinks.tiktok
                    : `https://tiktok.com/@${socialLinks.tiktok.replace("@", "")}`
                }
                label="TikTok"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </SocialLink>
            )}
            {socialLinks.youtube && (
              <SocialLink
                href={
                  socialLinks.youtube.startsWith("http")
                    ? socialLinks.youtube
                    : `https://youtube.com/${socialLinks.youtube}`
                }
                label="YouTube"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </SocialLink>
            )}
          </div>
        )}

        {/* Powered By */}
        {showPoweredBy && (
          <div className="opacity-60 hover:opacity-100 transition-opacity">
            <PoweredBy />
          </div>
        )}

        {/* Copyright */}
        <p className="text-xs text-muted-foreground/60">
          &copy; {new Date().getFullYear()} Todos os direitos reservados
        </p>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center justify-center size-10 rounded-full border border-border/50 bg-card/60 text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary hover:bg-primary/10"
      aria-label={label}
    >
      {children}
    </Link>
  );
}
