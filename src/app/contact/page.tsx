import type { Metadata } from "next";
import { Phone, Mail, MessageCircle, Clock, MapPin, Instagram, Facebook } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHero from "@/components/ui/PageHero";
import BookingForm from "@/components/contact/BookingForm";
import FaqAccordion from "@/components/contact/FaqAccordion";
import { siteConfig, buildWhatsAppLink } from "@/data/site";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description:
    "Get in touch with Khaam Siraa Resort in Arunachal Pradesh to plan a day picnic, water park visit or overnight stay. Call, email, WhatsApp or fill out our booking form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsappLink = buildWhatsAppLink(
    "Hi Khaam Siraa Resort! I have a question about a stay."
  );

  const contactMethods = [
    {
      icon: Phone,
      label: "Call Us",
      value: siteConfig.contact.phone,
      href: `tel:${siteConfig.contact.phoneRaw}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat Instantly",
      href: whatsappLink,
      external: true,
    },
    {
      icon: Mail,
      label: "Email Us",
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
    },
  ];

  return (
    <>
      <PageHero
        image={images.contactHero}
        eyebrow="Contact & Booking"
        title="Plan Your Escape"
        description="Whether it's a day by the water, a water park visit or a night in a riverside hut — reach out directly, or send your details below and we'll confirm within a few hours."
        imagePosition="50% 30%"
      />

      <section className="bg-[var(--color-background)] py-24 sm:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <SectionHeading eyebrow="Get In Touch" title="Every Escape Begins With A Conversation" align="left" />
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
                Whether it&rsquo;s a day picnic with the kids, a friends&rsquo; trip to the water park or a
                family outing that turns into an overnight stay, our team is on hand to put it together with you.
              </p>

              <div className="mt-8 space-y-4">
                {contactMethods.map((method) => (
                  <a
                    key={method.label}
                    href={method.href}
                    target={method.external ? "_blank" : undefined}
                    rel={method.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 rounded-2xl border border-[var(--color-border)] p-4 transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-alt)]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                      <method.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[var(--color-muted)]">{method.label}</p>
                      <p className="text-sm font-semibold text-[var(--color-secondary)]">
                        {method.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-4 rounded-2xl border border-[var(--color-border)] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[var(--color-muted)]">Location</p>
                  <p className="text-sm font-semibold text-[var(--color-secondary)]">
                    {siteConfig.contact.address}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-start gap-4 rounded-2xl border border-[var(--color-border)] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[var(--color-muted)]">Business Hours</p>
                  {siteConfig.contact.businessHours.map((bh) => (
                    <p key={bh.day} className="text-sm font-semibold text-[var(--color-secondary)]">
                      {bh.day}: {bh.hours}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                {[
                  { href: siteConfig.links.instagram, icon: Instagram, label: "Instagram" },
                  { href: siteConfig.links.facebook, icon: Facebook, label: "Facebook" },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>

              <div className="mt-8 h-56 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)]">
                <iframe
                  title="Khaam Siraa Resort location map"
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(
                    siteConfig.contact.mapsQuery
                  )}&output=embed`}
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              <BookingForm />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-surface-alt)] py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Questions, Answered" />
          <div className="mx-auto mt-16 max-w-3xl">
            <FaqAccordion />
          </div>
        </Container>
      </section>
    </>
  );
}
