import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Avatar } from "@/components/design/primitives";

it.each([
  ["Quản trị dự án", "QD"],
  ["  QUẢN   TRỊ  DỰ ÁN  ".normalize("NFD"), "QD"],
  ["Đặng Minh Phương", "ĐP"],
  ["An", "A"],
  [" ", "KS"],
])("hiện đúng chữ đại diện cho %s", (name, expected) => {
  const avatar = renderToStaticMarkup(createElement(Avatar, { name }));
  expect(avatar).toContain(`>${expected}</span>`);
});
