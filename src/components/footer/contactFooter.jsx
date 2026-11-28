import ContactForm from "./contactForm";
import { Mail, MapPin, Phone } from "lucide-react";

const contactDetails = [
  {
    label: "Email",
    value: "macsavandal@gmail.com",
    href: "mailto:macsavandal@gmail.com",
    Icon: Mail,
  },
  { label: "Phone", value: "+63 991 015 4074", Icon: Phone },
  { label: "Location", value: "Apalit, Pampanga, Philippines", Icon: MapPin },
];

export default function contactFooter() {
  return (
    <>
      <footer className="mx-auto grid max-w-7xl grid-cols-1 gap-10 border-2 px-4 py-4 sm:px-8 sm:py-8 lg:grid-cols-2 lg:gap-16 lg:py-14 lg:px-14 mb-5 rounded-2xl ">
        <div>
          <h2 className="text-3xl font-extrabold sm:text-3xl md:text-4xl lg:text-5xl">
            LET'S WORK
          </h2>
          <h1 className="text-4xl font-black sm:text-5xl md:text-6xl lg:text-7xl">
            TOGETHER
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl lg:text-2xl">
            Open for opportunities and exciting collaboration. Feel free to
            reach out through my social media or write your message on the form
            whether its a question or just dropping to say hi, I'll try my best
            to get back to you!
          </p>

          <ul className="mt-8 space-y-5">
            {contactDetails.map(({ label, value, href, Icon }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">{label}</p>
                  {href ? (
                    <a
                      className="break-all text-base text-foreground transition hover:underline"
                      href={href}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-base text-foreground">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <ContactForm />
        </div>
      </footer>

      <div className="mt-5 flex w-full max-w-none flex-col gap-4 bg-neutral-950 px-4 py-4 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-neutral-400 sm:px-8 sm:py-5 lg:flex-row lg:items-center lg:justify-between lg:px-14">
        <p>© {new Date().getFullYear()} MAC SAVANDAL. ALL RIGHTS RESERVED.</p>
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </>
  );
}
