import { CallCard } from "@/components/contact/CallCard";
import { AddressRow, LinkedInRow } from "@/components/contact/ContactDetails";
import { MapCard } from "@/components/contact/MapCard";
import { RequestForm } from "@/components/contact/RequestForm";
import { Container } from "@/components/ui/Container";
import { company } from "@/lib/company";
import { FORMSPREE_FORM_ID } from "@/lib/env";
import { getPhoneDisplay } from "@/lib/phone";

const SECTION_TITLE = "Let's build something great together.";

export function Contact() {
  const serviceTitles = company.services.map((service) => service.title);

  return (
    <section id="contact" data-theme="light" className="bg-white py-18 lg:py-30">
      <Container className="flex flex-col gap-6 lg:grid lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-6">
          <h2 className="text-32 font-heading text-ink lg:mb-4 lg:text-48">{SECTION_TITLE}</h2>
          <CallCard />
          <AddressRow />
          <LinkedInRow />
          <MapCard />
        </div>
        <RequestForm
          formId={FORMSPREE_FORM_ID}
          serviceTitles={serviceTitles}
          phoneDisplay={getPhoneDisplay()}
        />
      </Container>
    </section>
  );
}
