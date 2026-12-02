import { expect, test } from "vitest";
import { QUESTIONS, SCREENING, SECTIONS } from "../config/questionBank";
import type { Answers } from "../engine/rules";
import type { SosaAnswer } from "../types";
import { exportSosaToMarkdown, hasAnySosaAnswers, sosaExportFilename } from "./exportSosaToMarkdown";

const bank = { sections: SECTIONS, questions: QUESTIONS, screening: SCREENING };
const owner = { fullName: "Jane O'Neil", email: "jane@example.com" };
const exportedAt = new Date("2026-12-02T08:00:00Z");
const submittedAt = "2026-10-20T10:00:00Z";

function ans(questionId: string, patch: Partial<SosaAnswer> = {}): SosaAnswer {
  return { questionId, value: {}, estimates: {}, marker: null, updatedAt: "2026-10-20T09:00:00Z", ...patch };
}
function run(answers: Answers, submitted: string | null = submittedAt, currency: "GBP" | null = "GBP") {
  return exportSosaToMarkdown({ bank, answers, submission: submitted ? { submitted_at: submitted } : null, currency, owner, exportedAt });
}
/** The text between one question heading and the next. */
function block(md: string, heading: string) {
  const start = md.indexOf(`**${heading}`);
  expect(start).toBeGreaterThan(-1);
  const end = md.indexOf("\n**", start + 2);
  return md.slice(start, end === -1 ? undefined : end);
}

test("header carries name, email, export date and submission state", () => {
  expect(run({}).split("\n").slice(0, 3)).toEqual([
    "# Sales Operating System Audit — Jane O'Neil", "",
    "jane@example.com · Exported 2026-12-02 · Submitted 20 Oct 2026",
  ]);
  expect(run({}, null)).toContain("· Not submitted");
});

test("filename is sales-os-audit-<slug>-<date>.md", () => {
  expect(sosaExportFilename(owner, exportedAt)).toBe("sales-os-audit-jane-o-neil-2026-12-02.md");
  expect(sosaExportFilename({ fullName: null, email: "bob.smith@x.com" }, exportedAt)).toBe("sales-os-audit-bob-smith-2026-12-02.md");
});

test("hasAnySosaAnswers is false only when there are no answers at all", () => {
  expect(hasAnySosaAnswers({})).toBe(false);
  expect(hasAnySosaAnswers({ q1_9: ans("q1_9", { marker: "dont_know" }) })).toBe(true);
});

test("markers replace the answer and unanswered questions say No answer", () => {
  const md = run({ q1_9: ans("q1_9", { marker: "not_doing", value: { answer: "ignored" } }) });
  expect(block(md, "1.9 ")).toContain("We don't do this");
  expect(block(md, "1.9 ")).not.toContain("ignored");
  expect(block(md, "1.10 ")).toContain("No answer");
});

test("edited-after-submit line appears only for later edits", () => {
  const md = run({
    q1_9: ans("q1_9", { value: { answer: "A lead" }, updatedAt: "2026-10-21T10:00:00Z" }),
    q1_10: ans("q1_10", { value: { answer: "Qualified" } }),
  });
  expect(block(md, "1.9 ")).toContain("_Edited after submit · 21 Oct 2026_");
  expect(block(md, "1.10 ")).not.toContain("Edited after submit");
});

test("long text is a blockquote that keeps line breaks", () => {
  const md = run({ q1_9: ans("q1_9", { value: { answer: "Line one\nLine two" } }) });
  expect(block(md, "1.9 ")).toContain("> Line one\n> Line two");
});

test("choice shows the option label and hidden fields are skipped", () => {
  const md = run({ q1_14: ans("q1_14", { value: { answer: { key: "yes" }, detail: "should not show" } }) });
  expect(block(md, "1.14 ")).toContain("Yes");
  expect(block(md, "1.14 ")).not.toContain("should not show");
  expect(block(md, "1.14 ")).not.toContain("- **Where do they differ?:**");
  const shown = run({ q1_14: ans("q1_14", { value: { answer: { key: "no" }, detail: "Sales vs ops" } }) });
  expect(block(shown, "1.14 ")).toContain("No\n\n- **Where do they differ?:**\n  > Sales vs ops");
});

test("list items nest sub-fields, format money, and keep (est.) on the exact path", () => {
  const answers: Answers = {
    q2_1: ans("q2_1", {
      value: { clients: { items: [{ id: "a1", values: { industry: "SaaS", staff: 1200, revenue: 50000 } }] } },
      estimates: { "clients.a1.revenue": true },
    }),
  };
  const md = block(run(answers), "2.1 ");
  expect(md).toContain("- Client 1\n");
  expect(md).toContain("  - **Staff:** 1,200\n");
  expect(md).toMatch(/  - \*\*Annual revenue:\*\* £50,000 \(est\.\)/);
  expect(md).toContain("  - **Location:** No answer");
  expect(block(run(answers, submittedAt, null), "2.1 ")).toContain("50,000 (currency not set) (est.)");
});

test("uploads list file names and full link URLs, never a storage path", () => {
  const md = block(run({
    q2_13: ans("q2_13", {
      value: {
        answer: "yes",
        file: { items: [
          { id: "f1", kind: "file", path: "owner/q2_13/secret.pdf", name: "icp.pdf", size: 1, mime: "application/pdf" },
          { id: "l1", kind: "link", url: "https://example.com/doc" },
        ] },
      },
    }),
  }), "2.13 ");
  expect(md).toContain("- icp.pdf");
  expect(md).toContain("- https://example.com/doc");
  expect(md).not.toContain("secret.pdf");
});

test("screening comes first and screening-only questions stay out of sections", () => {
  const md = run({ q0_1: ans("q0_1", { value: { answer: { key: "just_me" } } }) });
  expect(md.indexOf("## Screening")).toBeLessThan(md.indexOf("## 1. "));
  expect(block(md, "Who handles sales today?")).toContain("Just me");
  expect(md).not.toContain("**0.1 ");
});
