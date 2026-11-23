import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  new URL("../src/app/globals.css", import.meta.url),
  "utf8",
);
function colorsFrom(rule: RegExp) {
  const block = css.match(rule)?.[1] ?? "";
  return Object.fromEntries(
    Array.from(
      block.matchAll(/--color-app-([\w-]+):\s*(#[0-9a-f]{6});/gi),
      ([, name, color]) => [name, color],
    ),
  );
}

const lightColors = colorsFrom(/@theme static \{([^}]+)\}/);
const darkColors = {
  ...lightColors,
  ...colorsFrom(/:root\[data-theme="dark"\] \{([^}]+)\}/),
  white: "#ffffff",
};

function luminance(hex: string) {
  const srgb = [1, 3, 5].map(
    (index) => parseInt(hex.slice(index, index + 2), 16) / 255,
  );
  const [red, green, blue] = srgb.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(
  colors: Record<string, string>,
  foreground: string,
  background: string,
) {
  const a = luminance(colors[foreground]);
  const b = luminance(colors[background]);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const textPairs = [
  ["ink", "canvas"],
  ["ink", "surface"],
  ["ink", "subtle"],
  ["text", "surface"],
  ["text", "subtle"],
  ["muted", "canvas"],
  ["muted", "surface"],
  ["muted", "subtle"],
  ["primary", "canvas"],
  ["primary", "surface"],
  ["primary", "primary-50"],
  ["primary-dark", "primary-100"],
  ["success", "success-soft"],
  ["amber", "amber-soft"],
  ["danger", "danger-soft"],
  ["danger", "surface"],
  ["info", "info-soft"],
  ["academic", "academic-soft"],
  ["office", "office-soft"],
  ["oversight", "subtle"],
];

const boundaryPairs = [
  ["control", "surface"],
  ["control", "canvas"],
  ["control", "subtle"],
  ["focus", "canvas"],
  ["focus", "surface"],
  ["focus", "subtle"],
  ["focus", "primary-50"],
  ["focus", "academic-soft"],
  ["focus", "info-soft"],
  ["focus", "office-soft"],
];

describe.each([
  {
    theme: "sáng",
    colors: lightColors,
    buttonPairs: [
      ["surface", "primary"],
      ["surface", "primary-dark"],
      ["surface", "danger"],
    ],
  },
  {
    theme: "tối",
    colors: darkColors,
    buttonPairs: [
      ["white", "primary-fill"],
      ["white", "primary-fill-hover"],
      ["white", "danger-fill"],
    ],
  },
])("TC-UI-12 — tương phản token nền $theme", ({ colors, buttonPairs }) => {
  it.each([...textPairs, ...buttonPairs])(
    "%s trên %s đạt ít nhất 4,5:1 cho chữ",
    (foreground, background) => {
      expect(contrast(colors, foreground, background)).toBeGreaterThanOrEqual(
        4.5,
      );
    },
  );

  it.each(boundaryPairs)(
    "%s trên %s đạt ít nhất 3:1 cho ranh giới và focus",
    (foreground, background) => {
      expect(contrast(colors, foreground, background)).toBeGreaterThanOrEqual(
        3,
      );
    },
  );
});
