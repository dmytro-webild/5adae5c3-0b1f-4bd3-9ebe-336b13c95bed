import { Outlet, useLocation } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";
import StrandField from "@/components/kit/StrandField";

export default function Layout() {
  const { pathname } = useLocation();
  const isCodeSpace = pathname === "/codespace";

  return (
    <div
      className={
        isCodeSpace
          ? "relative isolate flex min-h-svh flex-col bg-deep text-deep-foreground lg:h-svh lg:overflow-hidden"
          : "relative isolate flex min-h-svh flex-col bg-background text-foreground"
      }
      data-button="expand"
      data-card="white"
      data-pattern="glow"
    >
      {!isCodeSpace && <StrandField />}
      <header
        data-webild-section="Header"
        data-tone={isCodeSpace ? "deep" : undefined}
        className={isCodeSpace ? "no-print shrink-0" : "no-print relative z-[60]"}
      >
        <NavbarFloatingPill
          brand="GrowthMind"
          fullBleedDark={isCodeSpace}
          navItems={[
            {
              name: "Home",
              href: "/"
            },
            {
              name: "CodeSpace",
              href: "/codespace"
            },
            {
              name: "Resume Builder",
              href: "/resume-builder"
            },
            {
              name: "Features",
              href: "/#product"
            },
            {
              name: "Pricing",
              href: "/#pricing"
            }
          ]}
          cta={{
            text: "Get Started",
            href: "/#pricing"
          }}
          introDelay={0.05}
        />
      </header>
      <main
        className={isCodeSpace ? "flex min-h-0 flex-1 flex-col" : "relative z-[1] flex-grow"}
        data-button="expand"
        data-card="white"
        data-pattern="glow"
      >
        <Outlet />
      </main>
      {!isCodeSpace && (
      <footer data-webild-section="Footer" data-section="footer" className="no-print relative z-[1]">
        <FooterTrayWordmark
          brand="GrowthMind"
          wordmark="GrowthMind."
          columns={[
            {
              title: "Platform",
              links: [
                {
                  text: "Courses",
                  href: "/#product"
                },
                {
                  text: "CodeSpace",
                  href: "/codespace"
                },
                {
                  text: "Community",
                  href: "/#customers"
                },
                {
                  text: "Practice Questions",
                  href: "/codespace"
                }
              ]
            },
            {
              title: "Career Tools",
              links: [
                {
                  text: "Company Prep",
                  href: "/#product"
                },
                {
                  text: "Resume Builder",
                  href: "/resume-builder"
                },
                {
                  text: "Hiring Radar",
                  href: "/#product"
                },
                {
                  text: "Study Planner",
                  href: "/#product"
                }
              ]
            },
            {
              title: "Account & Plans",
              links: [
                {
                  text: "My Progress",
                  href: "/#customers"
                },
                {
                  text: "My Profile",
                  href: "/#customers"
                },
                {
                  text: "Settings",
                  href: "/#statement-dark-panel-board-1"
                },
                {
                  text: "Pricing Plans",
                  href: "/#pricing"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Help & FAQ",
                  href: "/#faq-tray-accordion-1"
                },
                {
                  text: "Contact Support",
                  href: "/#statement-dark-panel-board-1"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 GrowthMind. All rights reserved."
          topText="Back to top"
        />
      </footer>
      )}
    </div>
  );
}
