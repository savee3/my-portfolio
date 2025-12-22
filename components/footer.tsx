import Link from "next/link"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      href: "https://web.facebook.com/savindi.nayananjalee.2025/?rdid=u74rXoNACPVeBRQC",
      icon: Linkedin,
      label: "Facebook"
    },
    {
      href: "https://www.instagram.com/savindi_nayananjalee/",
      icon: Twitter,
      label: "Instagram"
    },
    {
      href: "https://savindi-nayananjalee.netlify.app/www.linkedin.com/in/savindi-nayananjalee-3712651b9",
      icon: Linkedin,
      label: "LinkedIn"
    },
    { href: "mailto:savindinayananjalee85@gmail.com", icon: Mail, label: "Email" },
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4">
              <span className="text-primary">&lt;</span>
              Portfolio
              <span className="text-primary">/&gt;</span>
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground">
              Building modern web applications with cutting-edge technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h4 className="text-xs sm:text-sm md:text-base font-semibold mb-3 sm:mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link
                  href="#about"
                  className="text-xs sm:text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="#projects"
                  className="text-xs sm:text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="#experience"
                  className="text-xs sm:text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-xs sm:text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="text-center sm:text-left sm:col-span-2 lg:col-span-1">
            <h4 className="text-xs sm:text-sm md:text-base font-semibold mb-3 sm:mb-4 text-foreground">Connect</h4>
            <div className="flex gap-3 sm:gap-4 justify-center sm:justify-start">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-border text-center">
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground">
            &copy; {currentYear} Portfolio. Built with Next.js and NestJS.
          </p>
        </div>
      </div>
    </footer>
  )
}
