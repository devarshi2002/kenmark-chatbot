import * as XLSX from "xlsx";
import path from "path";

export function loadKnowledge() {
  const filePath = path.join(process.cwd(), "data/knowledge.xlsx");
  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<any>(sheet);

  return rows.map((row) => ({
    question: row.Question,
    answer: row.Answer,
  }));
}
