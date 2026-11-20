import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RequestForm } from "@/components/contact/RequestForm";

const SERVICES = ["Website Design & Development", "Business Automation"];
const PHONE = "+91 XXXXX XXXXX";

function renderForm(formId = "abc123") {
  const user = userEvent.setup();
  render(<RequestForm formId={formId} serviceTitles={SERVICES} phoneDisplay={PHONE} />);
  return user;
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Full name *"), "Jane Smith");
  await user.type(screen.getByLabelText("Email *"), "jane@company.com");
  await user.click(screen.getByRole("combobox", { name: "Service needed *" }));
  await user.click(screen.getByRole("option", { name: "Business Automation" }));
  await user.type(screen.getByLabelText("Project details *"), "We need a new site.");
}

function getSubmitButton() {
  return screen.getByRole("button", { name: /Send Request|Sending…|Try Again/ });
}

describe("RequestForm", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("validates a field on blur", async () => {
    const user = renderForm();
    await user.click(screen.getByLabelText("Full name *"));
    await user.tab();
    expect(screen.getByText("Please fill in this field.")).toBeTruthy();
    expect(screen.getByLabelText("Full name *").getAttribute("aria-invalid")).toBe("true");

    await user.type(screen.getByLabelText("Email *"), "jane@company");
    await user.tab();
    expect(screen.getByText("Please enter a valid email address.")).toBeTruthy();
  });

  it("shows every error on submit and does not send", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = renderForm();
    await user.click(getSubmitButton());
    expect(screen.getAllByText("Please fill in this field.")).toHaveLength(3);
    expect(screen.getByText("Please enter a valid email address.")).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("supports the service listbox with the keyboard", async () => {
    const user = renderForm();
    const combobox = screen.getByRole("combobox", { name: "Service needed *" });
    await user.click(screen.getByLabelText("Phone"));
    await user.tab();
    expect(document.activeElement).toBe(combobox);
    await user.keyboard("{ArrowDown}");
    expect(combobox.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getAllByRole("option")).toHaveLength(3);
    await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(combobox.textContent).toContain("Not sure yet");
    expect(combobox.getAttribute("aria-expanded")).toBe("false");
    await user.keyboard("{ArrowDown}{Escape}");
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("shows the sending state, then the success message", async () => {
    let resolveFetch: (response: Response) => void = () => undefined;
    const fetchMock = vi.fn<typeof fetch>(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const user = renderForm();
    await fillValidForm(user);
    await user.click(getSubmitButton());

    const sendingButton = screen.getByRole("button", { name: "Sending…" });
    expect(sendingButton.getAttribute("aria-disabled")).toBe("true");
    expect(sendingButton.hasAttribute("disabled")).toBe(false);
    expect(screen.getByRole("status").textContent).toBe("Sending your request…");
    expect((screen.getByLabelText("Full name *") as HTMLInputElement).value).toBe("Jane Smith");

    resolveFetch(new Response("{}", { status: 200 }));
    const heading = await screen.findByRole("heading", {
      name: "Thanks, Jane! Your request is in.",
    });
    expect(
      screen.getByText("Our team will reply within 1 business day with next steps."),
    ).toBeTruthy();
    expect(screen.queryByText(/sent a copy/)).toBeNull();
    expect(screen.getByText(/Need to talk sooner\? Call/).textContent).toBe(
      `Need to talk sooner? Call ${PHONE}`,
    );
    await waitFor(() => expect(document.activeElement).toBe(heading));
    expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toMatchObject({
      _subject: "New request: Business Automation — Jane Smith",
    });

    await user.click(screen.getByRole("button", { name: "Send Another Request" }));
    expect((screen.getByLabelText("Full name *") as HTMLInputElement).value).toBe("");
  });

  it("shows the error banner and Try Again when sending fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    const user = renderForm();
    await fillValidForm(user);
    await user.click(getSubmitButton());
    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toContain("We couldn't send your request.");
    expect(alert.textContent).toContain(`or call us on ${PHONE}.`);
    expect(screen.getByRole("button", { name: "Try Again" })).toBeTruthy();
  });

  it("shows the error state without calling Formspree when the form ID is missing", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = renderForm("");
    await fillValidForm(user);
    await user.click(getSubmitButton());
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("keeps focus on the submit button from sending through to the error", async () => {
    let rejectFetch: (error: Error) => void = () => undefined;
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(
        () =>
          new Promise<Response>((_resolve, reject) => {
            rejectFetch = reject;
          }),
      ),
    );
    const user = renderForm();
    await fillValidForm(user);
    const submitButton = getSubmitButton();
    await user.click(submitButton);
    expect(submitButton.textContent).toContain("Sending…");
    expect(document.activeElement).toBe(submitButton);

    rejectFetch(new TypeError("offline"));
    await screen.findByRole("button", { name: "Try Again" });
    expect(document.activeElement).toBe(submitButton);
    expect(submitButton.getAttribute("aria-disabled")).toBeNull();
  });

  it("jumps to the first option that starts with a typed letter", async () => {
    const user = renderForm();
    const combobox = screen.getByRole("combobox", { name: "Service needed *" });
    await user.click(screen.getByLabelText("Phone"));
    await user.tab();
    await user.keyboard("n");
    expect(combobox.getAttribute("aria-expanded")).toBe("true");
    expect(combobox.getAttribute("aria-activedescendant")).toBe("request-service-option-2");
    await user.keyboard("b");
    expect(combobox.getAttribute("aria-activedescendant")).toBe("request-service-option-1");
    await user.keyboard("{Enter}");
    expect(combobox.textContent).toContain("Business Automation");
  });
});
