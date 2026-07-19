"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  previewImport,
  commitImport,
  type PreviewState,
  type CommitState,
} from "@/app/(app)/admin/students/import/actions";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const initialPreview: PreviewState = { rows: [], rawCsv: "", error: null };
const initialCommit: CommitState = { inserted: 0, error: null };

const STATUS_LABEL: Record<string, string> = {
  valid: "New",
  "already-in-db": "Already in DB",
  "duplicate-in-file": "Duplicate in file",
  malformed: "Malformed",
};

export default function ImportStudentsPage() {
  const [previewState, previewAction, previewPending] = useActionState(
    previewImport,
    initialPreview
  );
  const [commitState, commitAction, commitPending] = useActionState(
    commitImport,
    initialCommit
  );

  const validRows = previewState.rows.filter((r) => r.status === "valid");
  const hasPreview = previewState.rawCsv.length > 0;

  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-16 sm:px-6">
      <Link href="/admin/students" className="text-sm text-ink-600 hover:text-brand-700">
        &larr; Students
      </Link>
      <h1 className="text-3xl text-ink-900">Import students from CSV</h1>
      <p className="text-ink-600">
        CSV columns: name, email (a header row is expected and skipped). Preview
        and confirm before anything is written &mdash; no emails are sent on
        import.
      </p>

      {commitState.inserted > 0 ? (
        <Card className="p-6 shadow-sm">
          <p className="text-ink-900">
            Imported {commitState.inserted} new student
            {commitState.inserted === 1 ? "" : "s"}.
          </p>
          <Button
            className="mt-4"
            nativeButton={false}
            render={<Link href="/admin/students">Back to students</Link>}
          />
        </Card>
      ) : !hasPreview ? (
        <Card className="p-6 shadow-sm">
          <form action={previewAction} className="flex flex-col gap-3">
            <input
              type="file"
              name="csv"
              accept=".csv"
              required
              className="text-sm text-ink-600 file:mr-3 file:rounded-md file:border file:border-line file:bg-surface file:px-3 file:py-1.5 file:text-sm"
            />
            <Button type="submit" disabled={previewPending} className="self-start">
              {previewPending ? "Parsing…" : "Preview import"}
            </Button>
            {previewState.error && (
              <p className="text-sm text-danger">{previewState.error}</p>
            )}
          </form>
        </Card>
      ) : (
        <>
          <Card className="flex flex-col gap-3 p-6 shadow-sm">
            <p className="text-ink-900">
              {validRows.length} new student{validRows.length === 1 ? "" : "s"}{" "}
              ready to import, out of {previewState.rows.length} rows parsed.
            </p>
            <div className="max-h-80 overflow-y-auto rounded-md border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-2 text-ink-600">
                  <tr>
                    <th className="px-3 py-2 font-medium">Name</th>
                    <th className="px-3 py-2 font-medium">Email</th>
                    <th className="px-3 py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {previewState.rows.map((row, i) => (
                    <tr key={i} className="border-b border-line last:border-0">
                      <td className="px-3 py-2 text-ink-900">{row.name || "—"}</td>
                      <td className="px-3 py-2 text-ink-600">{row.email || "—"}</td>
                      <td className="px-3 py-2">
                        <span
                          className={
                            row.status === "valid" ? "text-brand-700" : "text-ink-400"
                          }
                        >
                          {STATUS_LABEL[row.status]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <form action={commitAction} className="flex flex-col items-start gap-3">
            <input type="hidden" name="rawCsv" value={previewState.rawCsv} />
            <Button type="submit" disabled={commitPending || validRows.length === 0}>
              {commitPending ? "Importing…" : `Confirm import (${validRows.length} new)`}
            </Button>
            {commitState.error && (
              <p className="text-sm text-danger">{commitState.error}</p>
            )}
          </form>
        </>
      )}
    </section>
  );
}
