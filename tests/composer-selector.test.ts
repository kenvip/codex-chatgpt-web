import { expect, test } from "bun:test";
import { CHATGPT_COMPOSER_VARIANTS } from "../src/chatgpt-ui/composer";

test("markdown composer matches without data-chatgpt-composer on the form", () => {
  expect(CHATGPT_COMPOSER_VARIANTS.markdown).not.toContain("data-chatgpt-composer");
  expect(CHATGPT_COMPOSER_VARIANTS.markdown).toContain("form [data-composer-markdown]");
});
