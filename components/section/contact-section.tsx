import { SectionHeader } from "@/components/section-header"
import { ContactForm } from "@/components/contact-form"
import { Mail, MapPin, Phone } from "lucide-react"

export function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "savindinayananjalee85@gmail.com",
      href: "mailto:savindinayananjalee85@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+94 75-067-1328 / +94 75-672-1158 / +94 78-386-7710",
      href: "tel:+94750671328",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "N0 388/1, Pitipana South, Homagama, Sri Lanka",
    },
    {
      icon: MapPin,
      label: "University",
      value: "South Eastern University of Sri Lanka"
    }
  ]

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader title="Get In Touch" subtitle="Have a project in mind? Let's work together" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-foreground">Let's Talk</h3>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                I am committed to dedicating myself fully to the responsibilities and challenges that come with the role.
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                Feel free to reach out to me through any of the contact methods below!
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-primary/10">
                    <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-muted-foreground">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm sm:text-base text-foreground hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm sm:text-base text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  )
}
