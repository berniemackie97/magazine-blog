# Backlog

Draft articles waiting for review. Nothing here is part of the Astro content
collections, so nothing here can publish by accident: the site only reads
`src/content/`.

## Layout

```
backlog/
  README.md          this file
  VOICE.md           editorial voice guide
  manifest.json      provenance and review state for every draft
  drafts/*.mdx       one article per file, valid post frontmatter
  issues/*.json      issue pitches, valid issue JSON, not publishable as-is
```

## Workflow

1. A draft is written by a model (see `writtenBy` in the manifest) from a brief
   grounded in one of Bernie's repositories.
2. Bernie, or an editing model, reviews it. Status moves
   `pending -> approved | rejected`. Edits are made directly in the draft.
3. An approved draft is moved into `src/content/posts/`, `draft` flipped to
   `false`, its date set, and `order` / `coverPriority` assigned. The manifest
   entry moves to `published`.

A daily bot can read `manifest.json`, pick one `pending` entry, run it through a
review/edit pass, and only then promote it. The manifest is the source of truth
for what happened to each file; the MDX frontmatter stays schema-valid at all
times so a promoted draft needs no rewriting.

## Status values

| status    | meaning                                                        |
| --------- | -------------------------------------------------------------- |
| pending   | generated, not reviewed                                        |
| approved  | edited and good enough to publish                               |
| rejected  | not usable; kept for the record                                 |
| published | moved into `src/content/posts/` and live (or queued for a release) |
| retired   | removed from the live collection, with its publication history preserved |

## Notes

- Frontmatter must stay valid against `src/lib/content/schema.ts`
  (`postsSchema`). Do not add custom keys there; put provenance in the manifest
  instead.
- `draft: true` is required in every backlog draft.
- The manifest is append-only for status history: add a `history` item instead
  of deleting an earlier decision.
