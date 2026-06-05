import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import vm from "vm";

describe("HSK Pain Points Dataset Tests", () => {
  it("should extract and parse categories dataset from script.js", () => {
    const scriptPath = path.resolve(__dirname, "../script.js");
    const scriptCode = fs.readFileSync(scriptPath, "utf8");

    // Match the declaration of 'categories' array
    const match = scriptCode.match(/const categories\s*=\s*(\[[\s\S]*?\n\]);/);
    expect(match).not.toBeNull();

    const categoriesDeclaration = match[0];

    // Execute the extracted code in a sandboxed VM
    const context = {};
    vm.createContext(context);
    const categories = vm.runInNewContext(
      categoriesDeclaration + "; categories",
      context,
    );

    expect(Array.isArray(categories)).toBe(true);
    expect(categories.length).toBe(8);

    // Verify properties of each category
    categories.forEach((cat) => {
      expect(cat).toHaveProperty("id");
      expect(typeof cat.id).toBe("number");

      expect(cat).toHaveProperty("title");
      expect(typeof cat.title).toBe("string");

      expect(cat).toHaveProperty("shortTitle");
      expect(typeof cat.shortTitle).toBe("string");

      expect(cat).toHaveProperty("emoji");
      expect(typeof cat.emoji).toBe("string");

      expect(cat).toHaveProperty("color");
      expect(cat.color).toMatch(/^#[0-9a-fA-F]{6}$/); // Hex color format

      expect(cat).toHaveProperty("quotes");
      expect(Array.isArray(cat.quotes)).toBe(true);
      expect(cat.quotes.length).toBeGreaterThan(0);

      // Verify quotes structure
      cat.quotes.forEach((quote) => {
        expect(quote).toHaveProperty("speaker");
        expect(typeof quote.speaker).toBe("string");
        expect(quote.speaker.length).toBeGreaterThan(0);

        expect(quote).toHaveProperty("text");
        expect(typeof quote.text).toBe("string");
        expect(quote.text.length).toBeGreaterThan(0);
      });
    });
  });
});
