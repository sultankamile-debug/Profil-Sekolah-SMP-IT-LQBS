import { useState } from 'react';
import { ExternalLink, FileSpreadsheet, Link2, RefreshCw, Unlink } from 'lucide-react';
import { useSchool } from '../contexts/SchoolContext';
import {
  createRegistrationSpreadsheet,
  extractSpreadsheetId,
  getSpreadsheetMeta,
  SheetsAuthError,
  syncRegistrationsToSheet,
} from '../lib/googleSheets';
import { saveSpmbSettings } from '../lib/schoolService';
import type { Registration } from '../types/school';

interface GoogleSheetsSyncPanelProps {
  registrations: Registration[];
  onNotice: (type: 'ok' | 'err', text: string) => void;
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export function GoogleSheetsSyncPanel({
  registrations,
  onNotice,
}: GoogleSheetsSyncPanelProps) {
  const {
    school,
    spmb,
    refreshContent,
    sheetsAccessToken,
    reconnectGoogleSheets,
    clearSheetsToken,
  } = useSchool();

  const [sheetInput, setSheetInput] = useState(spmb.sheetsUrl || spmb.sheetsId || '');
  const [busy, setBusy] = useState<'auth' | 'create' | 'link' | 'sync' | 'unlink' | null>(null);
  const [showConfirmSync, setShowConfirmSync] = useState(false);

  const ensureToken = async (): Promise<string | null> => {
    if (sheetsAccessToken) return sheetsAccessToken;
    setBusy('auth');
    try {
      const nextToken = await reconnectGoogleSheets();
      if (!nextToken) {
        onNotice('err', 'Izin akses Google Sheets belum diberikan. Silakan coba masuk kembali.');
        return null;
      }
      return nextToken;
    } catch {
      onNotice('err', 'Autentikasi Google dibatalkan atau pop-up diblokir browser.');
      return null;
    } finally {
      setBusy(null);
    }
  };

  const handleConnectClick = async () => {
    const token = await ensureToken();
    if (token) {
      onNotice('ok', 'Akun Google Sheets berhasil terhubung untuk sesi ini.');
    }
  };

  const handleCreateSheet = async () => {
    const token = await ensureToken();
    if (!token) return;
    setBusy('create');
    try {
      const title = `Rekap Pendaftaran SPMB - ${school.shortName}`;
      const created = await createRegistrationSpreadsheet(token, title);
      await saveSpmbSettings({
        ...spmb,
        sheetsId: created.spreadsheetId,
        sheetsUrl: created.spreadsheetUrl,
        sheetsTitle: created.title,
      });
      await refreshContent();
      setSheetInput(created.spreadsheetUrl);

      if (registrations.length > 0) {
        const res = await syncRegistrationsToSheet(token, created.spreadsheetId, registrations);
        onNotice(
          'ok',
          `Google Sheet "${created.title}" berhasil dibuat dan ${res.rowCount} data pendaftar telah disinkronkan.`
        );
      } else {
        onNotice(
          'ok',
          `Google Sheet "${created.title}" berhasil dibuat dan siap menerima data pendaftar.`
        );
      }
    } catch (err) {
      if (err instanceof SheetsAuthError) {
        clearSheetsToken();
        onNotice('err', err.message);
      } else {
        onNotice(
          'err',
          err instanceof Error ? err.message : 'Gagal membuat Google Sheet baru.'
        );
      }
    } finally {
      setBusy(null);
    }
  };

  const handleLinkExisting = async () => {
    const id = extractSpreadsheetId(sheetInput);
    if (!id) {
      onNotice(
        'err',
        'Masukkan tautan Google Sheets atau Spreadsheet ID yang valid.'
      );
      return;
    }
    const token = await ensureToken();
    if (!token) return;
    setBusy('link');
    try {
      const meta = await getSpreadsheetMeta(token, id);
      await saveSpmbSettings({
        ...spmb,
        sheetsId: id,
        sheetsUrl: meta.spreadsheetUrl,
        sheetsTitle: meta.title,
      });
      await refreshContent();
      setSheetInput(meta.spreadsheetUrl);
      onNotice('ok', `Berhasil terhubung ke Google Sheet "${meta.title}" (tab: ${meta.sheetTitle}).`);
    } catch (err) {
      if (err instanceof SheetsAuthError) {
        clearSheetsToken();
        onNotice('err', err.message);
      } else {
        onNotice(
          'err',
          err instanceof Error
            ? err.message
            : 'Gagal mengakses Google Sheet tersebut. Pastikan akun Google memiliki izin edit.'
        );
      }
    } finally {
      setBusy(null);
    }
  };

  const handleConfirmSync = async () => {
    setShowConfirmSync(false);
    if (!spmb.sheetsId) return;
    const token = await ensureToken();
    if (!token) return;
    setBusy('sync');
    try {
      const result = await syncRegistrationsToSheet(token, spmb.sheetsId, registrations);
      onNotice(
        'ok',
        `${result.rowCount} data pendaftar berhasil disinkronkan ke tab "${result.sheetTitle}".`
      );
    } catch (err) {
      if (err instanceof SheetsAuthError) {
        clearSheetsToken();
        onNotice('err', err.message);
      } else {
        onNotice(
          'err',
          err instanceof Error ? err.message : 'Gagal menyinkronkan data ke Google Sheet.'
        );
      }
    } finally {
      setBusy(null);
    }
  };

  const handleUnlink = async () => {
    setBusy('unlink');
    try {
      await saveSpmbSettings({
        ...spmb,
        sheetsId: '',
        sheetsUrl: '',
        sheetsTitle: '',
      });
      setSheetInput('');
      await refreshContent();
      onNotice('ok', 'Tautan Google Sheet dilepas dari dashboard.');
    } catch {
      onNotice('err', 'Gagal melepas tautan Google Sheet.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="bg-white border border-[#DCE4E0] rounded-sm p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-sm bg-[#E9F1ED] text-[#0A3B2C] flex items-center justify-center shrink-0">
            <FileSpreadsheet className="w-5 h-5" strokeWidth={1.7} />
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#0A3B2C] leading-tight">
              Integrasi Google Sheets
            </h3>
            <p className="text-sm text-[#43574F] mt-1 leading-relaxed">
              Setiap pendaftaran online tersimpan aman di database sekolah dan dapat langsung
              disinkronkan ke Google Sheets resmi panitia.
            </p>
          </div>
        </div>

        {!sheetsAccessToken && (
          <button
            type="button"
            onClick={() => void handleConnectClick()}
            disabled={busy !== null}
            className="inline-flex items-center justify-center gap-2.5 px-4 py-2.5 text-sm font-medium text-[#1F1F1F] bg-white border border-[#747775]/45 hover:bg-[#F7F8F8] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <GoogleIcon />
            <span>{busy === 'auth' ? 'Menghubungkan...' : 'Hubungkan Google Sheets'}</span>
          </button>
        )}
      </div>

      {spmb.sheetsId ? (
        <div className="border-t border-[#DCE4E0] pt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#647870]">Spreadsheet terhubung</p>
            <p className="text-sm font-semibold text-[#11221B] truncate">
              {spmb.sheetsTitle || 'Google Sheet SPMB'}
            </p>
            <a
              href={spmb.sheetsUrl || `https://docs.google.com/spreadsheets/d/${spmb.sheetsId}/edit`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0A3B2C] hover:underline mt-0.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Buka Google Sheet
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowConfirmSync(true)}
              disabled={busy !== null}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${busy === 'sync' ? 'animate-spin' : ''}`} />
              <span>
                {busy === 'sync'
                  ? 'Menyinkronkan...'
                  : `Sinkronkan ke Google Sheet (${registrations.length})`}
              </span>
            </button>
            <button
              type="button"
              onClick={() => void handleUnlink()}
              disabled={busy !== null}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#43574F] hover:text-red-700 border border-[#DCE4E0] hover:border-red-200 rounded-sm cursor-pointer"
            >
              <Unlink className="w-3.5 h-3.5" />
              Lepas
            </button>
          </div>
        </div>
      ) : (
        <div className="border-t border-[#DCE4E0] pt-4 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => void handleCreateSheet()}
              disabled={busy !== null}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>{busy === 'create' ? 'Membuat Sheet...' : 'Buat Google Sheet Baru'}</span>
            </button>

            <div className="flex-1 flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={sheetInput}
                onChange={(e) => setSheetInput(e.target.value)}
                placeholder="Atau tempel URL / ID Google Sheet yang sudah ada"
                className="flex-1 px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm bg-[#FAFBF9] focus:bg-white focus:border-[#0A3B2C] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => void handleLinkExisting()}
                disabled={busy !== null || !sheetInput.trim()}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0A3B2C] bg-[#E9F1ED] hover:bg-[#D7E6DF] border border-[#DCE4E0] rounded-sm cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>{busy === 'link' ? 'Menghubungkan...' : 'Tautkan Sheet'}</span>
              </button>
            </div>
          </div>
          <p className="text-xs text-[#647870]">
            Catatan keamanan: izin akses Google Sheets hanya disimpan sementara di memori selama
            tab browser terbuka dan otomatis dihapus saat Anda keluar.
          </p>
        </div>
      )}

      {/* Mandatory explicit confirmation dialog before updating user-owned spreadsheet */}
      {showConfirmSync && (
        <div
          className="fixed inset-0 z-50 bg-[#041D15]/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi sinkronisasi Google Sheets"
        >
          <div className="bg-white border border-[#DCE4E0] rounded-sm max-w-md w-full p-6 space-y-4">
            <h4 className="font-display text-2xl font-semibold text-[#0A3B2C]">
              Konfirmasi Sinkronisasi Google Sheet
            </h4>
            <p className="text-sm text-[#43574F] leading-relaxed">
              Isi tab pertama pada spreadsheet{' '}
              <strong>{spmb.sheetsTitle || 'Google Sheet SPMB'}</strong> akan diperbarui dengan{' '}
              <strong className="tabular-nums">{registrations.length}</strong> data pendaftar SPMB
              terbaru. Data sebelumnya di rentang A1:K akan diganti dengan daftar terbaru.
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmSync(false)}
                className="px-4 py-2 text-xs font-semibold text-[#43574F] border border-[#DCE4E0] hover:bg-[#F2F6F4] rounded-sm cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmSync()}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm cursor-pointer"
              >
                Konfirmasi Sinkronisasi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
