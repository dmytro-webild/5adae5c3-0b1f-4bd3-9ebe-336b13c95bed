import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="white" data-pattern="glow">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="GrowthMind"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Features",
              href: "#product"
            },
            {
              name: "Explore",
              href: "#gallery-tilt-cards"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Reviews",
              href: "#customers"
            }
          ]}
          cta={{
            text: "Get Started",
            href: "#pricing"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="white" data-pattern="glow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="GrowthMind"
          wordmark="GrowthMind."
          columns={[
            {
              title: "Platform",
              links: [
                {
                  text: "Courses",
                  href: "#product"
                },
                {
                  text: "CodeSpace",
                  href: "#product"
                },
                {
                  text: "Community",
                  href: "#customers"
                },
                {
                  text: "Practice Questions",
                  href: "#product"
                }
              ]
            },
            {
              title: "Career Tools",
              links: [
                {
                  text: "Company Prep",
                  href: "#product"
                },
                {
                  text: "Resume Builder",
                  href: "#product"
                },
                {
                  text: "Hiring Radar",
                  href: "#product"
                },
                {
                  text: "Study Planner",
                  href: "#product"
                }
              ]
            },
            {
              title: "Account & Plans",
              links: [
                {
                  text: "My Progress",
                  href: "#customers"
                },
                {
                  text: "My Profile",
                  href: "#customers"
                },
                {
                  text: "Settings",
                  href: "#statement-dark-panel-board-1"
                },
                {
                  text: "Pricing Plans",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Help & FAQ",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Contact Support",
                  href: "#statement-dark-panel-board-1"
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
    </div>
  );
}
