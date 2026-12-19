import { describe, expect, it } from "vitest";
import { CERTIFICATE, formatCertificateDate } from "@/lib/certificate";

describe("certificate", () => {
  it("writes the date it is opened on in full", () => {
    expect(formatCertificateDate(new Date(2026, 11, 19))).toBe("December 19, 2026");
    expect(formatCertificateDate(new Date(2027, 0, 3))).toBe("January 3, 2027");
  });

  it("is made out to Salma Hossam by Moaz Mohamed", () => {
    expect(CERTIFICATE.recipient).toBe("SALMA HOSSAM");
    expect(CERTIFICATE.presenter).toBe("Moaz Mohamed");
    expect(CERTIFICATE.specialTitle).toContain("Future Artificial Intelligence Engineer");
  });
});
