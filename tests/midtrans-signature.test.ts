import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyMidtransSignature } from "../src/lib/midtrans/signature";

describe("verifyMidtransSignature", () => {
  const input = {
    order_id: "SAAS-TEST-ORDER-1",
    status_code: "200",
    gross_amount: "149000.00",
    signature_key: createHash("sha512")
      .update("SAAS-TEST-ORDER-1200149000.00test-server-key")
      .digest("hex"),
  };

  it("accepts a valid Midtrans SHA-512 signature", () => {
    expect(verifyMidtransSignature(input, "test-server-key")).toBe(true);
  });

  it("ignores accidental whitespace around the configured Server Key", () => {
    expect(verifyMidtransSignature(input, "  test-server-key\n")).toBe(true);
  });

  it("rejects an empty Server Key", () => {
    expect(verifyMidtransSignature(input, "  \n")).toBe(false);
  });

  it("rejects a modified signature", () => {
    expect(verifyMidtransSignature({ ...input, signature_key: "0".repeat(128) }, "test-server-key")).toBe(false);
  });
});
