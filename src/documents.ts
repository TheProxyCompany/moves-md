import { blocks, changelog, fields, lifecycle, required, schemaPaths, statuses, tagline, version } from "./generated/protocol";

export const titles = {
  home: "MOVES.md", specification: "Specification", reference: "Reference",
  envelope: "Move envelope", blocks: "Block types", callbacks: "Callbacks",
  examples: "Examples", changelog: "Changelog",
};
export type PageId = keyof typeof titles;
export function pageFor(path: string): PageId | undefined {
  const clean = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
  if (clean === "/") return "home";
  return (Object.keys(titles) as PageId[]).find(id => id !== "home" && clean === `/${id}`);
}

export const heading = `Protocol version: ${version}`;
export const envelope = `Move envelope required fields: ${required.join(", ")}`;
export const summary = `${blocks.length} canonical block types, ${statuses.length} lifecycle statuses.`;

const moveExample = `{
  "protocol_version": "${version}",
  "id": "move_123",
  "source": "source_abc",
  "status": "pending",
  "title": "Choose the invoice follow-up",
  "lede": "Acme is 14 days overdue and has not replied to the first reminder. The next message should either preserve the relationship or apply firmer pressure.",
  "context": "Acme usually pays within a week. The account is worth $48k annually, and their champion is on parental leave until June. Finance wants the invoice cleared this month.",
  "created_at": "2026-05-02T18:00:00Z",
  "blocks": [
    {
      "id": "recommendation",
      "type": "text",
      "content": "Recommended path: send a relationship-preserving reminder to the finance alias, CC the interim sponsor, and set a Friday follow-up."
    },
    {
      "id": "decision",
      "type": "choice",
      "question": "What should happen next?",
      "options": ["Send the softer reminder", "Send the firmer reminder", "Hold until Monday"]
    }
  ]
}`;

const eventExample = `{
  "type": "move.made",
  "move_id": "move_123",
  "source": "source_abc",
  "created_at": "2026-05-02T18:04:00Z"
}`;

export const documents = {
  specification: { lifecycle, summary },
  reference: { lifecycle, summary, fields, blocks, moveExample, eventExample },
  envelope: { fields, lifecycle },
  blocks: { blocks, summary },
  callbacks: { lifecycle, callbacks: "A deferred block callback resumes work after a decision. The has_on_resolve field signals a resolve callback. A decision does not guarantee the work succeeded." },
  examples: { moveExample, eventExample },
  changelog: { changes: changelog.trim().split("\n").slice(2) },
};
export { schemaPaths, tagline };
