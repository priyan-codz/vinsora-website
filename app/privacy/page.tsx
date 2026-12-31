import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import privacy from "@/config/privacy.json";
import { company } from "@/lib/company";
import { getSectionHref } from "@/lib/navigation";
import { getPhoneDisplay, getPhoneHref } from "@/lib/phone";

export const metadata: Metadata = {
  title: `${privacy.title} | ${company.name}`,
  description: privacy.intro,
};

export default function PrivacyPage() {
  return (
    <>
      <Header anchorBase="/" />
      <main data-theme="light" className="bg-white py-16 lg:py-28">
        <Container className="flex flex-col gap-10 lg:gap-14">
          <div className="flex max-w-detail-summary flex-col gap-4">
            <h1 className="text-44 font-extrabold text-ink lg:text-56">{privacy.title}</h1>
            <p className="text-17 text-muted lg:text-20 lg:leading-150">{privacy.intro}</p>
            <p className="text-14 text-muted">{`Last updated ${privacy.updated}`}</p>
          </div>
          {privacy.sections.map((section) => (
            <section key={section.title} className="flex max-w-detail-summary flex-col gap-3">
              <h2 className="text-24 font-extrabold text-ink">{section.title}</h2>
              <p className="text-16 leading-155 text-muted lg:text-18">{section.text}</p>
            </section>
          ))}
          <p className="text-16 text-ink">
            Questions? Call{" "}
            <a
              href={getPhoneHref(getSectionHref("contact", "/"))}
              className="font-semibold whitespace-nowrap underline underline-offset-2"
            >
              {getPhoneDisplay()}
            </a>
          </p>
        </Container>
      </main>
      <Footer anchorBase="/" />
    </>
  );
}
