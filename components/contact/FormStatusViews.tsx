import type { Ref } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

type FormErrorBannerProps = {
  phoneDisplay: string;
};

export function FormErrorBanner({ phoneDisplay }: FormErrorBannerProps) {
  return (
    <div role="alert" className="flex gap-3 rounded-input bg-error-bg p-4">
      <span
        aria-hidden="true"
        className="grid size-6 shrink-0 place-items-center rounded-full bg-error text-14 leading-100 font-extrabold text-white"
      >
        !
      </span>
      <div className="flex flex-col gap-0.5">
        <p className="text-15 font-semibold text-error-text">We couldn&apos;t send your request.</p>
        <p className="text-14 text-ink">
          Please check your connection and try again, or call us on{" "}
          <span className="whitespace-nowrap">{phoneDisplay}</span>.
        </p>
      </div>
    </div>
  );
}

type FormSuccessProps = {
  firstName: string;
  phoneDisplay: string;
  headingRef: Ref<HTMLHeadingElement>;
  onReset: () => void;
};

export function FormSuccess({ firstName, phoneDisplay, headingRef, onReset }: FormSuccessProps) {
  return (
    <div className="flex flex-col items-start gap-5 lg:gap-6">
      <span
        aria-hidden="true"
        className="grid size-16 place-items-center rounded-full bg-accent text-ink"
      >
        <Icon name="tick-success" />
      </span>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="text-28 font-extrabold text-ink focus-visible:outline-none"
      >
        {`Thanks, ${firstName}! Your request is in.`}
      </h3>
      <p className="text-16 text-muted">
        Our team will reply within 1 business day with next steps.
      </p>
      <hr className="w-full border-border" />
      <p className="text-15 font-semibold text-ink">
        Need to talk sooner? Call <span className="whitespace-nowrap">{phoneDisplay}</span>
      </p>
      <Button variant="secondary" onClick={onReset}>
        Send Another Request
      </Button>
    </div>
  );
}
