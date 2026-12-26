export const metadata = {
  title: "Contact",
  description: "Contact Tipu Sultan for web apps, React Native mobile apps, Next.js, Laravel and full-stack development work.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | Tipu Sultan", description: "Contact Tipu Sultan for web apps, React Native mobile apps, Next.js, Laravel and full-stack development work.", url: "/contact" },
};

import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <ContactForm/>
  );
}