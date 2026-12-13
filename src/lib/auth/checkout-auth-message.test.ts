import { checkoutAuthFailureMessage } from "./checkout-auth-message";

describe("checkoutAuthFailureMessage", () => {
  it("maps auth / production-redacted errors", () => {
    expect(
      checkoutAuthFailureMessage(new Error("invalid claim: missing sub claim")),
    ).toMatch(/sign out/i);
    expect(
      checkoutAuthFailureMessage(
        "An error occurred in the Server Components render. The specific message is omitted in production builds",
      ),
    ).toMatch(/sign out/i);
  });

  it("maps Server Actions host / CSRF failures", () => {
    expect(
      checkoutAuthFailureMessage(new Error("Invalid Server Actions request.")),
    ).toMatch(/sign out/i);
    expect(
      checkoutAuthFailureMessage(
        "`x-forwarded-host` header with value `st-sarees.vercel.app` does not match `origin`",
      ),
    ).toMatch(/sign out/i);
  });

  it("leaves normal checkout errors alone", () => {
    expect(checkoutAuthFailureMessage("Cashfree order creation failed")).toBe(
      null,
    );
  });
});
