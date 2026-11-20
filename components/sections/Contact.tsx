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
    <section id="contact" data-theme="dark" className="bg-ink py-18 lg:py-30">
      <Container className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex flex-col gap-6 lg:w-125 lg:shrink-0 lg:gap-7">
          <h2 className="text-32 font-extrabold text-white lg:text-48">{SECTION_TITLE}</h2>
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
