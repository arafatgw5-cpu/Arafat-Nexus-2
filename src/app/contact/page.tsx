import type { ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import Container from "@/components/Container";
import { profileData } from "@/constants";
import { Mail, MapPinCheck, Phone } from "lucide-react";

interface ContactInfoItem {
  title: string;
  description: string;
  icon: ReactNode;
}

const infoData: ContactInfoItem[] = [
  { title: "Phone", description: profileData.phone, icon: <Phone /> },
  { title: "Email", description: profileData.email, icon: <Mail /> },
  {
    title: "Location",
    description: profileData.location,
    icon: <MapPinCheck />,
  },
];

const ContactPage = () => {
  return (
    <Container className="py-6 md:py-12">
      <div className="flex flex-col md:flex-row gap-6 md:gap-14">
        <div className="w-full md:w-2/3">
          <ContactForm />
        </div>
        <div className="w-full md:w-1/3 flex flex-col justify-center gap-4 md:gap-8">
          {infoData.map((item) => (
            <div key={item.title} className="flex items-center space-x-4">
              <span className="rounded-md bg-[var(--color-primary)]/10 p-4 text-[var(--color-primary)]">
                {item.icon}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-muted)]">
                  {item.title}
                </h3>
                <p className="text-[var(--color-text)]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default ContactPage;
