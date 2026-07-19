export type ImportRowStatus = "valid" | "already-in-db" | "duplicate-in-file" | "malformed";

export type ImportRow = {
  name: string;
  email: string;
  status: ImportRowStatus;
};

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (inQuotes) {
      if (char === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        current += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      fields.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  fields.push(current);
  return fields;
}

/** Parses a `name,email,...` CSV (header row skipped) and classifies each row. */
export function parseStudentsCsv(text: string, existingEmails: Set<string>): ImportRow[] {
  const lines = text.trim().split(/\r?\n/);
  const [, ...dataLines] = lines;
  const seen = new Set<string>();
  const rows: ImportRow[] = [];

  for (const line of dataLines) {
    if (!line.trim()) continue;
    const [nameRaw, emailRaw] = parseCsvLine(line);
    const name = (nameRaw ?? "").trim();
    const email = (emailRaw ?? "").trim().toLowerCase();

    if (!email.includes("@") || !name) {
      rows.push({ name, email, status: "malformed" });
      continue;
    }
    if (seen.has(email)) {
      rows.push({ name, email, status: "duplicate-in-file" });
      continue;
    }
    seen.add(email);
    if (existingEmails.has(email)) {
      rows.push({ name, email, status: "already-in-db" });
      continue;
    }
    rows.push({ name, email, status: "valid" });
  }

  return rows;
}
