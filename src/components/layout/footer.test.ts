import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Footer } from "./footer";

const REMOVED_DEAD_ROUTES = [
  "/pricing",
  "/become-mentor",
  "/about",
  "/blog",
  "/contact",
  "/careers",
  "/privacy",
  "/terms",
];

const EXPECTED_VALID_HREFS = [
  "/mentors",
  "/how-it-works",
  "/qa",
  "https://twitter.com",
  "https://linkedin.com",
  "https://github.com",
];

const EXPECTED_TEST_IDS = [
  "footer",
  "brand_section",
  "logo_link",
  "platform_section",
  "footer_qa_guide_link",
  "social_links",
  "twitter_link",
  "linkedin_link",
  "github_link",
];

function extractHrefs(html: string): string[] {
  return Array.from(html.matchAll(/href="([^"]+)"/g), (match) => match[1]);
}

describe("Footer", () => {
  test("does not render any removed 404 navigation links", () => {
    const html = renderToStaticMarkup(createElement(Footer));
    const hrefs = extractHrefs(html);

    for (const deadRoute of REMOVED_DEAD_ROUTES) {
      expect(hrefs).not.toContain(deadRoute);
    }
  });

  test("renders all valid navigation links, social links, and preserved data-testid attributes", () => {
    const html = renderToStaticMarkup(createElement(Footer));
    const hrefs = extractHrefs(html);

    for (const validHref of EXPECTED_VALID_HREFS) {
      expect(hrefs).toContain(validHref);
    }

    for (const testId of EXPECTED_TEST_IDS) {
      expect(html).toContain(`data-testid="${testId}"`);
    }
  });
});
