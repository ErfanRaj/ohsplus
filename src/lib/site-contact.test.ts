import { expect, it } from "vitest";
import { CONTACT_EMAIL, CONTACT_HREF } from "./site-contact";
import { createVentWorkbook } from "./ventilation-excel";
import { calculate, SAMPLE_INPUT } from "./ventilation";

it("uses the work address for contact destinations and the exported report", async () => {
  expect(CONTACT_EMAIL).toBe("ohs.plus.pro@gmail.com");
  expect(CONTACT_HREF).toBe("mailto:ohs.plus.pro@gmail.com");
  const workbook = await createVentWorkbook(SAMPLE_INPUT, calculate(SAMPLE_INPUT));
  const guide = workbook.getWorksheet("راهنمای استفاده");
  if (!guide) throw new Error("Missing report guide");
  const addresses: string[] = [];
  guide.eachRow((row) => {
    const value = row.getCell(1).value;
    const text =
      typeof value === "string"
        ? value
        : value && typeof value === "object" && "richText" in value
          ? value.richText.map((part) => part.text).join("")
          : "";
    addresses.push(...(text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? []));
  });
  expect(addresses).toEqual(["ohs.plus.pro@gmail.com"]);
});
