import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="REDFURY"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Projects",
              href: "#model"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            }
          ]}
          primaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="REDFURY"
          note="Join the REDFURY network and start building your gaming identity with high-performance tools and original competitive IPs."
          columns={[
            {
              title: "Ecosystem",
              links: [
                {
                  text: "Featured IPs",
                  href: "#model"
                },
                {
                  text: "Engine Services",
                  href: "#services"
                },
                {
                  text: "About REDFURY",
                  href: "#about"
                }
              ]
            },
            {
              title: "Network",
              links: [
                {
                  text: "Creator Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Knowledge Base",
                  href: "#faq"
                },
                {
                  text: "Get In Touch",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Discord Community",
                  href: "#contact"
                },
                {
                  text: "YouTube Channel",
                  href: "#contact"
                },
                {
                  text: "24/7 Global Support",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 REDFURY Digital Systems. All rights reserved."
        />
      </footer>
    </div>
  );
}
