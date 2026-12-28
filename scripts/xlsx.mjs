/** Writes one plain Excel file: a note on top, a header row, then rows of text. No package needed. */
import { crc32 } from "node:zlib";

const xml = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const main = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"';
const office = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const packages = "http://schemas.openxmlformats.org/package/2006";

/** Cell looks, by their place in `cellXfs` below. The first is Excel's own, which never wraps long lines. */
export const looks = { plain: 1, header: 2, urgent: 3, fillIn: 4, note: 5, small: 6 };

const fill = (color) => `<fill><patternFill patternType="solid"><fgColor rgb="FF${color}"/></patternFill></fill>`;
const look = (font, fillId, border) =>
  `<xf numFmtId="49" fontId="${font}" fillId="${fillId}" borderId="${border}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>`;
const side = (name) => `<${name} style="thin"><color rgb="FFBFBFBF"/></${name}>`;
const styles = `${head}<styleSheet ${main}><fonts count="4"><font><sz val="12"/><name val="Arial"/></font><font><b/><sz val="12"/><color rgb="FFFFFFFF"/><name val="Arial"/></font><font><b/><sz val="12"/><color rgb="FF9C0006"/><name val="Arial"/></font><font><sz val="9"/><color rgb="FF808080"/><name val="Arial"/></font></fonts><fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${["1F3864", "FFE699", "E2F0D9", "F2F2F2"].map(fill).join("")}</fills><borders count="2"><border/><border>${["left", "right", "top", "bottom"].map(side).join("")}</border></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="7"><xf/>${look(0, 0, 1)}${look(1, 2, 1)}${look(2, 3, 1)}${look(0, 4, 1)}${look(0, 5, 0)}${look(3, 0, 1)}</cellXfs></styleSheet>`;

const column = (i) => String.fromCharCode(65 + i);

/** Each cell is a text, or { text, look }. `columns` holds { title, width }. */
export function makeXlsx({ sheet, note, columns, rows }) {
  const last = column(columns.length - 1);
  const cell = (value, x, y, usual) => {
    const { text = "", look: style = usual } = typeof value === "object" ? value : { text: value };
    return `<c r="${column(x)}${y}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${xml(text)}</t></is></c>`;
  };
  const row = (cells, y, usual, more = "") =>
    `<row r="${y}"${more}>${cells.map((value, x) => cell(value, x, y, usual)).join("")}</row>`;
  const body = [
    ...note.map((text, i) => row([text], i + 1, looks.note, ' ht="22" customHeight="1"')),
    row(columns.map(({ title }) => title), note.length + 1, looks.header),
    ...rows.map((cells, i) => row(cells, note.length + 2 + i, looks.plain)),
  ].join("");
  const top = note.length + 1;
  const widths = columns.map(({ width }, i) => `<col min="${i + 1}" max="${i + 1}" width="${width}" customWidth="1"/>`);
  const merged = note.map((_, i) => `<mergeCell ref="A${i + 1}:${last}${i + 1}"/>`).join("");
  return zip({
    "[Content_Types].xml": `${head}<Types xmlns="${packages}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${[["workbook", "sheet.main"], ["styles", "styles"], ["worksheets/sheet1", "worksheet"]].map(([file, type]) => `<Override PartName="/xl/${file}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${type}+xml"/>`).join("")}</Types>`,
    "_rels/.rels": `${head}<Relationships xmlns="${packages}/relationships"><Relationship Id="rId1" Type="${office}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    "xl/_rels/workbook.xml.rels": `${head}<Relationships xmlns="${packages}/relationships"><Relationship Id="rId1" Type="${office}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${office}/styles" Target="styles.xml"/></Relationships>`,
    "xl/workbook.xml": `${head}<workbook ${main} xmlns:r="${office}"><sheets><sheet name="${xml(sheet)}" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">'${xml(sheet)}'!$${top}:$${top}</definedName></definedNames></workbook>`,
    "xl/styles.xml": styles,
    "xl/worksheets/sheet1.xml": `${head}<worksheet ${main}><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0"><pane ySplit="${top}" topLeftCell="A${top + 1}" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.join("")}</cols><sheetData>${body}</sheetData>${merged && `<mergeCells count="${note.length}">${merged}</mergeCells>`}<pageSetup orientation="landscape" fitToHeight="0"/></worksheet>`,
  });
}

/** An Excel file is a zip. Stored without packing: these are small. */
function zip(files) {
  const parts = [];
  const list = [];
  let at = 0;
  for (const [name, text] of Object.entries(files)) {
    const data = Buffer.from(text);
    const path = Buffer.from(name);
    const about = Buffer.alloc(26);
    about.writeUInt16LE(20, 0); // Version needed.
    about.writeUInt16LE(0x800, 2); // Names are UTF-8.
    about.writeUInt16LE(0x21, 8); // 1 January 1980: the same text always gives the same file.
    about.writeUInt32LE(crc32(data), 10);
    about.writeUInt32LE(data.length, 14);
    about.writeUInt32LE(data.length, 18);
    about.writeUInt16LE(path.length, 22);
    parts.push(Buffer.from("PK\x03\x04"), about, path, data);
    const place = Buffer.alloc(14);
    place.writeUInt32LE(at, 10);
    list.push(Buffer.from("PK\x01\x02\x14\x00"), about, place, path);
    at += 30 + path.length + data.length;
  }
  const index = Buffer.concat(list);
  const end = Buffer.alloc(22);
  end.write("PK\x05\x06", "latin1");
  end.writeUInt16LE(Object.keys(files).length, 8);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(index.length, 12);
  end.writeUInt32LE(at, 16);
  return Buffer.concat([...parts, index, end]);
}
