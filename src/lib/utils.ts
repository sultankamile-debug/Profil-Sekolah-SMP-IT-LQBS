export function sanitizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '6281179731113';
  if (digits.startsWith('0')) {
    return '62' + digits.slice(1);
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return digits;
}

export function buildWhatsappUrl(phoneRaw: string, message: string): string {
  const phone = sanitizeWhatsappNumber(phoneRaw);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function formatSocialHandle(
  platform: 'instagram' | 'facebook' | 'tiktok',
  value: string
): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (platform === 'instagram') {
    if (trimmed.includes('instagram.com/')) {
      const handle = trimmed.split('instagram.com/')[1]?.split(/[/?#]/)[0];
      return handle ? `@${handle.replace(/^@/, '')}` : trimmed;
    }
    return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
  }
  if (platform === 'tiktok') {
    if (trimmed.includes('tiktok.com/')) {
      const handle = trimmed.split('tiktok.com/')[1]?.split(/[/?#]/)[0];
      return handle ? `@${handle.replace(/^@/, '')}` : trimmed;
    }
    return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
  }
  if (trimmed.includes('facebook.com/search/top?q=')) {
    const q = trimmed.split('q=')[1]?.split('&')[0];
    return q ? decodeURIComponent(q) : 'Lampungquranic Boardingschool';
  }
  if (trimmed.includes('facebook.com/')) {
    const slug = trimmed.split('facebook.com/')[1]?.split(/[/?#]/)[0];
    return slug ? decodeURIComponent(slug) : trimmed;
  }
  return trimmed;
}

export function isValidImageUrl(url: string): boolean {
  if (!url) return false;
  return (
    url.startsWith('https://') ||
    url.startsWith('/src/assets/') ||
    url.startsWith('/assets/') ||
    url.startsWith('data:image/')
  );
}

/**
 * Compresses an uploaded image file on the client so it fits safely within
 * Firestore's document size limits (target <= 180KB data URL).
 */
export function compressImageFile(
  file: File,
  maxWidth = 960,
  quality = 0.75
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('File harus berupa gambar (JPG, PNG, WebP, atau SVG).'));
      return;
    }

    if (file.type === 'image/svg+xml') {
      if (file.size > 120 * 1024) {
        reject(new Error('Ukuran file SVG maksimal 120 KB.'));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Gagal membaca file SVG.'));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('File gambar tidak valid.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Browser tidak mendukung pemrosesan gambar.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        let dataUrl = canvas.toDataURL(outputType, quality);

        // If PNG is still large, re-encode as JPEG
        if (dataUrl.length > 380000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.68);
        }
        if (dataUrl.length > 430000) {
          reject(
            new Error(
              'Ukuran gambar setelah dikompresi masih terlalu besar. Gunakan gambar dengan resolusi lebih kecil.'
            )
          );
          return;
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export function formatIndonesianDate(isoDate: string): string {
  if (!isoDate) return '-';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}
