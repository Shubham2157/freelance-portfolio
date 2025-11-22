import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: "Services",
      links: ["Web Development", "Digital Marketing", "Mobile Apps", "Consulting"],
    },
    {
      title: "Company",
      links: ["About Us", "Blog", "Careers", "Press"],
    },
    {
      title: "Resources",
      links: ["Documentation", "Case Studies", "FAQ", "Support"],
    },
  ]

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ]

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-foreground rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold">TV</span>
              </div>
              <span className="text-xl font-bold">TechVision</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Transforming businesses through innovative digital solutions and strategic marketing.
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          {/* Social Links */}
          <div className="flex justify-between items-center flex-col sm:flex-row gap-6">
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>

            {/* Copyright */}
            <p className="text-primary-foreground/80 text-sm">
              © {currentYear} TechVision Agency. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
