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

  it("leaves normal checkout errors alone", () => {
    expect(checkoutAuthFailureMessage("Cashfree order creation failed")).toBe(
      null,
    );
  });
});
