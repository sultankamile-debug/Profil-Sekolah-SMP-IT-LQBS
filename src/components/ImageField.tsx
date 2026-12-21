import { useState, type ChangeEvent } from 'react';
import { Trash2, Upload } from 'lucide-react';
import { compressImageFile } from '../lib/utils';

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  maxWidth?: number;
  helperText?: string;
}

export function ImageField({
  label,
  value,
  onChange,
  maxWidth = 900,
  helperText = 'Unggah JPG/PNG/WebP/SVG atau masukkan tautan gambar HTTPS.',
}: ImageFieldProps) {
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setProcessing(true);
    try {
      const dataUrl = await compressImageFile(file, maxWidth, 0.74);
      onChange(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memproses gambar.');
    } finally {
      setProcessing(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[#11221B]">{label}</label>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0A3B2C] bg-[#E9F1ED] hover:bg-[#D7E6DF] border border-[#DCE4E0] rounded-sm cursor-pointer whitespace-nowrap shrink-0">
          <Upload className="w-3.5 h-3.5" />
          <span>{processing ? 'Memproses...' : 'Unggah File'}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            onChange={handleFile}
            className="hidden"
            disabled={processing}
          />
        </label>

        <input
          type="text"
          value={value.startsWith('data:') ? '' : value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            value.startsWith('data:')
              ? 'Gambar terunggah tersimpan (hapus untuk mengganti)'
              : 'Atau tempel URL gambar https://...'
          }
          className="flex-1 w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm bg-[#FAFBF9] focus:bg-white focus:border-[#0A3B2C] focus:outline-none"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50 border border-red-200 rounded-sm cursor-pointer shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Hapus
          </button>
        )}
      </div>

      {helperText && <p className="text-xs text-[#647870]">{helperText}</p>}
      {error && <p className="text-xs text-red-700">{error}</p>}

      {value && (
        <div className="mt-2 inline-block border border-[#DCE4E0] rounded-sm overflow-hidden bg-[#F2F6F4]">
          <img
            src={value}
            alt="Pratinjau gambar"
            referrerPolicy="no-referrer"
            className="h-24 w-auto max-w-[260px] object-contain"
          />
        </div>
      )}
    </div>
  );
}
