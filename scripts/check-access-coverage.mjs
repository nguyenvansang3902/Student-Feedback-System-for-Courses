// TC-ALL-02. Chạy từ gốc repo, kể cả trên tệp mới chưa được thêm vào Git.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import ts from "typescript";
import assert from "node:assert/strict";

const manifest = new Map(
  readFileSync("scripts/lib/access-coverage.txt", "utf8")
    .trim()
    .split(/\r?\n/)
    .filter((line) => !line.startsWith("#"))
    .map((line) => {
      const [file, methods, guard, test] = line.split(" ");
      return [file, { methods, guard, test }];
    }),
);
function ast(file) {
  return ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
}
function has(node, predicate) {
  return (
    predicate(node) ||
    !!ts.forEachChild(node, (child) => has(child, predicate) || undefined)
  );
}
function calls(node, name) {
  return has(
    node,
    (n) =>
      ts.isCallExpression(n) &&
      ts.isIdentifier(n.expression) &&
      n.expression.text === name,
  );
}
const methods = new Set([
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "HEAD",
  "OPTIONS",
]);
const files = readdirSync("src", { recursive: true })
  .map((f) => f.replaceAll("\\", "/"))
  .filter((f) => /\.[cm]?[jt]sx?$/.test(f) && !f.startsWith("generated/"));
let checked = 0;
for (const file of files) {
  const tree = ast("src/" + file);
  assert(
    !has(
      tree,
      (n) =>
        ts.isExpressionStatement(n) &&
        ts.isStringLiteral(n.expression) &&
        n.expression.text === "use server",
    ),
    "Server Action mới cần khai báo và kiểm quyền: " + file,
  );
  if (!file.startsWith("app/")) continue;
  const path = file.slice(4);
  const route = /(^|\/)route\.[jt]sx?$/.test(path);
  if (!route && !(path.includes("[") && /\/page\.[jt]sx?$/.test(path)))
    continue;
  const entry = manifest.get(path);
  assert(entry, "Thiếu ca kiểm quyền cho " + path);
  assert(existsSync(entry.test), "Thiếu tệp kiểm thử " + entry.test);
  if (route) {
    const found = [];
    for (const item of tree.statements) {
      if (ts.isExportDeclaration(item))
        throw Error("Cần kiểm tra handler được xuất lại tại " + path);
      if (!item.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword))
        continue;
      if (ts.isVariableStatement(item))
        for (const decl of item.declarationList.declarations)
          assert(
            !methods.has(decl.name.getText(tree)),
            "Cần khai báo handler dạng biến tại " + path,
          );
      if (!ts.isFunctionDeclaration(item) || !methods.has(item.name?.text))
        continue;
      const method = item.name.text;
      found.push(method);
      if (path === "api/health/route.ts" && method === "GET") continue; // API tình trạng công khai.
      if (path === "api/auth/[action]/route.ts" && method === "POST") {
        // Đăng nhập, yêu cầu thư và xác nhận token cần hoạt động trước khi có phiên.
        for (const call of [
          "assertSameOrigin",
          "login",
          "refreshSession",
          "changePassword",
          "getActor",
          "logout",
          "requestPasswordReset",
          "requestActivation",
          "resetPassword",
          "activateAccount",
          "startMfaSetup",
          "verifyMfa",
          "confirmMfaSetup",
          "startMfaPeriodChange",
          "confirmMfaPeriodChange",
          "cancelMfaPeriodChange",
        ])
          assert(calls(item, call), path + " thiếu " + call);
      } else
        assert(
          calls(item, entry.guard),
          method + " " + path + " thiếu " + entry.guard,
        );
    }
    assert.equal(found.sort().join(","), entry.methods, path);
  } else if (entry.guard.startsWith("layout:")) {
    const shell = entry.guard.slice(7);
    const layout = ast("src/app/" + path.split("/")[0] + "/layout.tsx");
    assert(
      has(
        layout,
        (n) => ts.isJsxOpeningElement(n) && n.tagName.getText(layout) === shell,
      ),
      path + " thiếu layout kiểm quyền",
    );
    const guardFile =
      shell === "ResultsShell"
        ? "survey-results/results-shell"
        : "workflows/workflow-shell";
    const shellTree = ast("src/components/" + guardFile + ".tsx");
    assert(
      calls(shellTree, "getPageActor") && calls(shellTree, "can"),
      path + " thiếu kiểm quyền trong shell",
    );
  } else assert(calls(tree, entry.guard), path + " thiếu " + entry.guard);
  manifest.delete(path);
  checked++;
}
assert.equal(manifest.size, 0, "Mục thừa: " + [...manifest.keys()].join(", "));
console.log(
  "TC-ALL-02: đã đối chiếu " +
    checked +
    " điểm vào với phương thức, kiểm quyền và bộ test.",
);
