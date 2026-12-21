import type { Registration } from '../types/school';

const SHEETS_BASE_URL = 'https://sheets.googleapis.com/v4/spreadsheets';

export const REGISTRATION_SHEET_HEADERS = [
  'Kode Pendaftaran',
  'Nama Lengkap Calon Siswa',
  'Tempat Lahir',
  'Tanggal Lahir',
  'Jenis Kelamin',
  'Asal Sekolah',
  'Nama Orang Tua / Wali',
  'Nomor WhatsApp',
  'Alamat Tempat Tinggal',
  'Catatan',
  'Status',
];

export class SheetsAuthError extends Error {
  constructor(message = 'Sesi izin Google Sheets berakhir. Silakan hubungkan kembali akun Google Anda.') {
    super(message);
    this.name = 'SheetsAuthError';
  }
}

export function extractSpreadsheetId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match?.[1]) return match[1];
  if (/^[a-zA-Z0-9-_]{20,120}$/.test(trimmed)) return trimmed;
  return null;
}

async function sheetsFetch<T>(
  url: string,
  accessToken: string,
  init: RequestInit = {}
): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });

  if (res.status === 401) {
    throw new SheetsAuthError();
  }

  if (!res.ok) {
    let detail = `Permintaan ke Google Sheets gagal (${res.status}).`;
    try {
      const errBody = await res.json();
      if (errBody?.error?.message) {
        detail = String(errBody.error.message);
      }
    } catch {
      // keep default error message
    }
    throw new Error(detail);
  }

  return (await res.json()) as T;
}

export async function createRegistrationSpreadsheet(
  accessToken: string,
  title: string
): Promise<{ spreadsheetId: string; spreadsheetUrl: string; title: string; sheetTitle: string }> {
  const sheetTitle = 'Pendaftar SPMB';
  const data = await sheetsFetch<{
    spreadsheetId: string;
    spreadsheetUrl: string;
    properties?: { title?: string };
    sheets?: { properties?: { title?: string } }[];
  }>(SHEETS_BASE_URL, accessToken, {
    method: 'POST',
    body: JSON.stringify({
      properties: { title },
      sheets: [
        {
          properties: {
            title: sheetTitle,
            gridProperties: {
              frozenRowCount: 1,
              rowCount: 1000,
              columnCount: REGISTRATION_SHEET_HEADERS.length,
            },
          },
        },
      ],
    }),
  });

  const resolvedTab = data.sheets?.[0]?.properties?.title || sheetTitle;

  await sheetsFetch(
    `${SHEETS_BASE_URL}/${encodeURIComponent(data.spreadsheetId)}/values/${encodeURIComponent(
      `${resolvedTab}!A1:K1`
    )}?valueInputOption=USER_ENTERED`,
    accessToken,
    {
      method: 'PUT',
      body: JSON.stringify({
        range: `${resolvedTab}!A1:K1`,
        majorDimension: 'ROWS',
        values: [REGISTRATION_SHEET_HEADERS],
      }),
    }
  );

  return {
    spreadsheetId: data.spreadsheetId,
    spreadsheetUrl: data.spreadsheetUrl,
    title: data.properties?.title || title,
    sheetTitle: resolvedTab,
  };
}

export async function getSpreadsheetMeta(
  accessToken: string,
  spreadsheetId: string
): Promise<{ title: string; sheetTitle: string; spreadsheetUrl: string }> {
  const data = await sheetsFetch<{
    spreadsheetId: string;
    spreadsheetUrl?: string;
    properties?: { title?: string };
    sheets?: { properties?: { title?: string } }[];
  }>(
    `${SHEETS_BASE_URL}/${encodeURIComponent(
      spreadsheetId
    )}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets.properties(title)`,
    accessToken
  );

  const firstTab = data.sheets?.[0]?.properties?.title;
  if (!firstTab) {
    throw new Error('Tidak ditemukan tab lembar kerja di dalam Google Sheet tersebut.');
  }

  return {
    title: data.properties?.title || 'Google Sheet SPMB',
    sheetTitle: firstTab,
    spreadsheetUrl:
      data.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`,
  };
}

export async function syncRegistrationsToSheet(
  accessToken: string,
  spreadsheetId: string,
  registrations: Registration[]
): Promise<{ rowCount: number; sheetTitle: string; spreadsheetUrl: string }> {
  const meta = await getSpreadsheetMeta(accessToken, spreadsheetId);

  const rows: string[][] = [
    REGISTRATION_SHEET_HEADERS,
    ...registrations.map((reg) => [
      reg.id,
      reg.studentName,
      reg.birthPlace,
      reg.birthDate,
      reg.gender,
      reg.previousSchool,
      reg.parentName,
      `'${reg.whatsapp}`,
      reg.address,
      reg.notes || '',
      reg.status,
    ]),
  ];

  // Clear existing range first so deleted rows do not remain stale
  const clearRange = `${meta.sheetTitle}!A1:K${Math.max(1000, rows.length + 10)}`;
  await sheetsFetch(
    `${SHEETS_BASE_URL}/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(
      clearRange
    )}:clear`,
    accessToken,
    { method: 'POST', body: JSON.stringify({}) }
  );

  const writeRange = `${meta.sheetTitle}!A1:K${rows.length}`;
  await sheetsFetch(
    `${SHEETS_BASE_URL}/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(
      writeRange
    )}?valueInputOption=USER_ENTERED`,
    accessToken,
    {
      method: 'PUT',
      body: JSON.stringify({
        range: writeRange,
        majorDimension: 'ROWS',
        values: rows,
      }),
    }
  );

  return {
    rowCount: registrations.length,
    sheetTitle: meta.sheetTitle,
    spreadsheetUrl: meta.spreadsheetUrl,
  };
}
