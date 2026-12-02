/**
 * Pure formatter — Sales Operating System Audit → Markdown string.
 * No side effects, no fetches. Mirrors the on-screen readback in
 * components/SosaQuestionReadback.tsx: same visibility rules, same wording,
 * same estimate paths.
 */
import { formatCurrency, type CurrencyCode } from "@/lib/format-currency";
import type {
  SosaField,
  SosaQuestion,
  SosaScreeningItem,
  SosaSection,
} from "../config/questionBank";
import type { SosaAnswer, SosaFieldValue, SosaMarker, SosaUploadItem } from "../types";
import {
  getHiddenQuestionIds,
  getLinkedRows,
  hasValue,
  isEditedAfterSubmit,
  isFieldVisible,
  isQuestionAnswered,
  isQuestionVisible,
  type Answers,
} from "../engine/rules";
import { formatSosaReviewDate } from "../engine/adminReview";

export type SosaExportInput = {
  bank: {
    sections: readonly SosaSection[];
    questions: readonly SosaQuestion[];
    screening: readonly SosaScreeningItem[];
  };
  answers: Answers;
  submission: { submitted_at: string | null } | null | undefined;
  currency: CurrencyCode | null;
  owner: { fullName: string | null; email: string };
  /** Defaults to now; injectable so the output is deterministic in tests. */
  exportedAt?: Date;
};

const MARKER_LABELS: Record<SosaMarker, string> = {
  dont_know: "Don't know",
  not_doing: "We don't do this",
  dont_have: "We don't have this",
};

const NO_ANSWER = "No answer";

type Ctx = { question: SosaQuestion; answer: SosaAnswer; answers: Answers; currency: CurrencyCode | null };

type ListItem = { id: string; values: Record<string, SosaFieldValue> };

function quote(text: string, indent: string): string[] {
  return text.split(/\r?\n/).map((line) => (line ? `${indent}> ${line}` : `${indent}>`));
}

function uploadLine(item: SosaUploadItem, field: Extract<SosaField, { type: "upload" }>): string {
  const slot = field.slots?.find((s) => s.key === item.slot)?.label;
  const body = item.kind === "link"
    ? item.name && item.name !== item.url ? `${item.name} (${item.url})` : item.url
    : item.name || "File";
  return slot ? `${slot}: ${body}` : body;
}

/**
 * A field's value as either one inline string or a block of lines
 * (already indented with `indent`).
 */
function fieldBody(
  field: SosaField,
  value: SosaFieldValue | undefined,
  path: string,
  ctx: Ctx,
  indent: string,
): { inline: string } | { block: string[] } {
  if (field.type === "linked") {
    const stored = value && typeof value === "object" && "rows" in value ? value.rows : {};
    const rows = getLinkedRows(field, ctx.answers);
    if (!rows.length) return { inline: NO_ANSWER };
    const block: string[] = [];
    for (const row of rows) {
      block.push(`${indent}- ${row.label}`);
      for (const sub of field.rowFields) {
        block.push(...fieldLines(sub, stored[row.rowKey]?.[sub.key], `${path}.${row.rowKey}.${sub.key}`, ctx, `${indent}  `, true));
      }
    }
    return { block };
  }
  if (!hasValue(value)) return { inline: NO_ANSWER };

  switch (field.type) {
    case "number": {
      if (typeof value !== "number") return { inline: NO_ANSWER };
      const formatted = field.unit === "money"
        ? ctx.currency
          ? formatCurrency(value, ctx.currency, { digits: 2 })
          : `${value.toLocaleString("en-GB")} (currency not set)`
        : `${value.toLocaleString("en-GB")}${field.unit === "percent" ? "%" : field.unit && field.unit !== "count" ? ` ${field.unit}` : ""}`;
      return { inline: `${formatted}${ctx.answer.estimates[path] ? " (est.)" : ""}` };
    }
    case "text":
    case "script":
      return typeof value === "string" ? { block: quote(value, indent) } : { inline: NO_ANSWER };
    case "yesno":
      return { inline: value === "yes" ? "Yes" : value === "no" ? "No" : NO_ANSWER };
    case "choice": {
      const choice = value && typeof value === "object" && "key" in value ? value : null;
      if (!choice) return { inline: NO_ANSWER };
      return {
        inline: choice.key === "other"
          ? `Other: ${choice.other ?? ""}`
          : field.options.find((o) => o.key === choice.key)?.label ?? choice.key,
      };
    }
    case "multi": {
      const multi = value && typeof value === "object" && "keys" in value ? value : null;
      if (!multi) return { inline: NO_ANSWER };
      return {
        block: multi.keys.map((key) => `${indent}- ${key === "other"
          ? `Other: ${multi.other ?? ""}`
          : field.options.find((o) => o.key === key)?.label ?? key}`),
      };
    }
    case "upload": {
      const items = value && typeof value === "object" && "items" in value
        ? value.items.filter((item): item is SosaUploadItem => "kind" in item)
        : [];
      if (!items.length) return { inline: NO_ANSWER };
      return { block: items.map((item) => `${indent}- ${uploadLine(item, field)}`) };
    }
    case "list": {
      const items = value && typeof value === "object" && "items" in value
        ? value.items.filter((item): item is ListItem => "values" in item)
        : [];
      if (!items.length) return { inline: NO_ANSWER };
      const block: string[] = [];
      items.forEach((item, i) => {
        block.push(`${indent}- ${field.itemLabel} ${i + 1}`);
        for (const sub of field.itemFields) {
          block.push(...fieldLines(sub, item.values[sub.key], `${path}.${item.id}.${sub.key}`, ctx, `${indent}  `, true));
        }
      });
      return { block };
    }
  }
}

/**
 * Lines for one field. Labelled (or nested) fields render as
 * "- **Label:** value"; an unlabelled top-level field renders its value bare.
 */
function fieldLines(
  field: SosaField,
  value: SosaFieldValue | undefined,
  path: string,
  ctx: Ctx,
  indent: string,
  nested: boolean,
): string[] {
  if (!isFieldVisible(field, ctx.answer, ctx.question.id, ctx.answers)) return [];
  const bullet = nested || !!field.label;
  if (!bullet) {
    const body = fieldBody(field, value, path, ctx, indent);
    return "inline" in body ? [`${indent}${body.inline}`] : body.block;
  }
  const head = field.label ? `${indent}- **${field.label}:**` : `${indent}-`;
  const body = fieldBody(field, value, path, ctx, `${indent}  `);
  if ("inline" in body) return [`${head} ${body.inline}`];
  return field.label ? [head, ...body.block] : body.block.length ? [`${head}`, ...body.block] : [head];
}

function editedLine(answer: SosaAnswer | undefined, submittedAt: string | null): string[] {
  return answer && isEditedAfterSubmit(answer, submittedAt)
    ? ["", `_Edited after submit · ${formatSosaReviewDate(answer.updatedAt)}_`]
    : [];
}

function questionBlock(
  question: SosaQuestion,
  heading: string,
  fields: readonly SosaField[],
  answered: boolean,
  input: SosaExportInput,
  submittedAt: string | null,
): string[] {
  const answer = input.answers[question.id];
  const lines = [`**${heading}**`, ""];
  if (answer?.marker) lines.push(MARKER_LABELS[answer.marker]);
  else if (!answer || !answered) lines.push(NO_ANSWER);
  else {
    const ctx: Ctx = { question, answer, answers: input.answers, currency: input.currency };
    const parts = fields
      .map((field) => fieldLines(field, answer.value[field.key], field.key, ctx, "", false))
      .filter((part) => part.length > 0);
    // Blank line between a bare value and a following bullet/quote keeps Markdown blocks apart.
    parts.forEach((part, i) => {
      if (i > 0) lines.push("");
      lines.push(...part);
    });
  }
  lines.push(...editedLine(answer, submittedAt), "");
  return lines;
}

export function hasAnySosaAnswers(answers: Answers | null | undefined): boolean {
  return !!answers && Object.keys(answers).length > 0;
}

export function sosaExportFilename(owner: { fullName: string | null; email: string }, date = new Date()): string {
  const nameSource = owner.fullName?.trim() || owner.email.split("@")[0] || "";
  const slug = nameSource.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "owner";
  return `sales-os-audit-${slug}-${date.toISOString().slice(0, 10)}.md`;
}

export function exportSosaToMarkdown(input: SosaExportInput): string {
  const { bank, answers, owner } = input;
  const submittedAt = input.submission?.submitted_at ?? null;
  const name = owner.fullName?.trim() || owner.email;
  const exported = (input.exportedAt ?? new Date()).toISOString().slice(0, 10);
  const parts: string[] = [
    `# Sales Operating System Audit — ${name}`,
    "",
    `${owner.email} · Exported ${exported} · ${submittedAt ? `Submitted ${formatSosaReviewDate(submittedAt)}` : "Not submitted"}`,
    "",
  ];

  const byId = new Map(bank.questions.map((q) => [q.id, q]));
  parts.push("## Screening", "");
  for (const item of bank.screening) {
    const question = byId.get(item.questionId);
    if (!question) continue;
    const fields = question.fields.filter((f) => item.fields.includes(f.key));
    const answer = answers[question.id];
    const answered = fields.some((f) => hasValue(answer?.value[f.key]));
    parts.push(...questionBlock(question, item.prompt, fields, answered, input, submittedAt));
  }

  const hidden = getHiddenQuestionIds(answers);
  for (const section of bank.sections) {
    const questions = bank.questions.filter((q) => q.section === section.number && isQuestionVisible(q, answers, hidden));
    if (!questions.length) continue;
    parts.push(`## ${section.number}. ${section.title}`, "");
    const render = (q: SosaQuestion) =>
      parts.push(...questionBlock(q, `${q.number} ${q.prompt}`, q.fields, isQuestionAnswered(q, answers), input, submittedAt));
    // Same order as the form and the review: ungrouped first, then each sub-group.
    const groups = new Map<string, SosaQuestion[]>();
    for (const q of questions) {
      if (!q.group) render(q);
      else groups.set(q.group, [...(groups.get(q.group) ?? []), q]);
    }
    for (const [group, qs] of groups) {
      parts.push(`### ${group}`, "");
      qs.forEach(render);
    }
  }

  return parts.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}
