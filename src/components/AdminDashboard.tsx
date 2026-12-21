import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Download,
  Lock,
  LogOut,
  MessageCircle,
  Plus,
  RefreshCw,
  Save,
  Trash2,
} from 'lucide-react';
import { useSchool } from '../contexts/SchoolContext';
import { DEFAULT_FACILITIES } from '../data/defaults';
import { BOOTSTRAPPED_ADMIN_EMAIL } from '../lib/firebase';
import {
  createAchievement,
  createGalleryItem,
  createNewsArticle,
  createTestimonial,
  deleteAchievement,
  deleteGalleryItem,
  deleteNewsArticle,
  deleteRegistration,
  deleteTestimonial,
  fetchRegistrations,
  saveSchoolSettings,
  saveSpmbSettings,
  updateRegistrationStatus,
} from '../lib/schoolService';
import { buildWhatsappUrl } from '../lib/utils';
import type {
  GalleryCategory,
  NewsCategory,
  Registration,
  RegistrationStatus,
  SchoolSettings,
  SpmbSettings,
} from '../types/school';
import { SchoolLogo } from './GeometricMark';
import { GoogleSheetsSyncPanel } from './GoogleSheetsSyncPanel';
import { ImageField } from './ImageField';
import { SafeImage } from './SafeImage';

type AdminTab =
  | 'registrations'
  | 'profile'
  | 'spmb'
  | 'gallery'
  | 'news'
  | 'achievements'
  | 'testimonials';

const TAB_ITEMS: { id: AdminTab; label: string }[] = [
  { id: 'registrations', label: 'Pendaftar SPMB' },
  { id: 'profile', label: 'Profil & Kontak' },
  { id: 'spmb', label: 'Info SPMB' },
  { id: 'gallery', label: 'Galeri Foto' },
  { id: 'news', label: 'Berita & Artikel' },
  { id: 'achievements', label: 'Prestasi Siswa' },
  { id: 'testimonials', label: 'Testimoni' },
];

const STATUS_OPTIONS: { value: RegistrationStatus; label: string }[] = [
  { value: 'baru', label: 'Baru' },
  { value: 'dihubungi', label: 'Dihubungi' },
  { value: 'terverifikasi', label: 'Terverifikasi' },
  { value: 'diterima', label: 'Diterima' },
  { value: 'arsip', label: 'Arsip' },
];

interface AdminDashboardProps {
  onBackToSite: () => void;
}

export function AdminDashboard({ onBackToSite }: AdminDashboardProps) {
  const {
    school,
    spmb,
    gallery,
    news,
    achievements,
    testimonials,
    refreshContent,
    user,
    authReady,
    isAdmin,
    loginWithGoogle,
    logout,
  } = useSchool();

  const [activeTab, setActiveTab] = useState<AdminTab>('registrations');
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Registrations state
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loadingRegs, setLoadingRegs] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'semua' | RegistrationStatus>('semua');

  // Editable Profile & Contact form
  const [schoolDraft, setSchoolDraft] = useState<SchoolSettings>(school);
  const [missionsText, setMissionsText] = useState(school.missions.join('\n'));
  const [goalsText, setGoalsText] = useState(school.goals.join('\n'));
  const [savingSchool, setSavingSchool] = useState(false);

  // Editable SPMB form
  const [spmbDraft, setSpmbDraft] = useState<SpmbSettings>(spmb);
  const [reqText, setReqText] = useState(spmb.requirements.join('\n'));
  const [flowText, setFlowText] = useState(spmb.flowSteps.join('\n'));
  const [savingSpmb, setSavingSpmb] = useState(false);

  // Gallery new form
  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState<GalleryCategory>('fasilitas');
  const [galFacilityKey, setGalFacilityKey] = useState('');
  const [galDesc, setGalDesc] = useState('');
  const [galImageUrl, setGalImageUrl] = useState('');
  const [savingGal, setSavingGal] = useState(false);

  // News new form
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState<NewsCategory>('kegiatan');
  const [newsDate, setNewsDate] = useState(new Date().toISOString().slice(0, 10));
  const [newsAuthor, setNewsAuthor] = useState('Admin Sekolah');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsImageUrl, setNewsImageUrl] = useState('');
  const [savingNews, setSavingNews] = useState(false);

  // Achievement new form
  const [achTitle, setAchTitle] = useState('');
  const [achStudent, setAchStudent] = useState('');
  const [achEvent, setAchEvent] = useState('');
  const [achLevel, setAchLevel] = useState('Kabupaten / Kota');
  const [achYear, setAchYear] = useState(String(new Date().getFullYear()));
  const [achDesc, setAchDesc] = useState('');
  const [achImageUrl, setAchImageUrl] = useState('');
  const [savingAch, setSavingAch] = useState(false);

  // Testimonial new form
  const [testName, setTestName] = useState('');
  const [testRole, setTestRole] = useState('Orang Tua / Wali Santri');
  const [testQuote, setTestQuote] = useState('');
  const [savingTest, setSavingTest] = useState(false);

  useEffect(() => {
    setSchoolDraft(school);
    setMissionsText(school.missions.join('\n'));
    setGoalsText(school.goals.join('\n'));
  }, [school]);

  useEffect(() => {
    setSpmbDraft(spmb);
    setReqText(spmb.requirements.join('\n'));
    setFlowText(spmb.flowSteps.join('\n'));
  }, [spmb]);

  const showNotice = (type: 'ok' | 'err', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 5000);
  };

  const loadRegistrations = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingRegs(true);
    try {
      const list = await fetchRegistrations();
      setRegistrations(list);
    } catch {
      showNotice('err', 'Gagal memuat data pendaftar SPMB.');
    } finally {
      setLoadingRegs(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadRegistrations();
    }
  }, [authReady, isAdmin, loadRegistrations]);

  const handleLogin = async () => {
    setAuthLoading(true);
    try {
      await loginWithGoogle();
    } catch {
      showNotice('err', 'Gagal masuk dengan Google. Pastikan pop-up browser diizinkan.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveSchool = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSchool(true);
    try {
      await saveSchoolSettings({
        ...schoolDraft,
        missions: missionsText.split('\n').map((s) => s.trim()).filter(Boolean),
        goals: goalsText.split('\n').map((s) => s.trim()).filter(Boolean),
      });
      await refreshContent();
      showNotice('ok', 'Profil, logo, dan kontak sekolah berhasil disimpan.');
    } catch {
      showNotice('err', 'Gagal menyimpan profil sekolah. Periksa kembali isian formulir.');
    } finally {
      setSavingSchool(false);
    }
  };

  const handleSaveSpmb = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSpmb(true);
    try {
      await saveSpmbSettings({
        ...spmbDraft,
        requirements: reqText.split('\n').map((s) => s.trim()).filter(Boolean),
        flowSteps: flowText.split('\n').map((s) => s.trim()).filter(Boolean),
      });
      await refreshContent();
      showNotice('ok', 'Informasi SPMB berhasil diperbarui.');
    } catch {
      showNotice('err', 'Gagal menyimpan informasi SPMB.');
    } finally {
      setSavingSpmb(false);
    }
  };

  const handleAddGallery = async (e: FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim() || !galImageUrl) {
      showNotice('err', 'Judul dan foto wajib diisi.');
      return;
    }
    setSavingGal(true);
    try {
      await createGalleryItem({
        title: galTitle,
        category: galCategory,
        facilityKey: galFacilityKey,
        description: galDesc,
        imageUrl: galImageUrl,
      });
      setGalTitle('');
      setGalDesc('');
      setGalFacilityKey('');
      setGalImageUrl('');
      await refreshContent();
      showNotice('ok', 'Foto berhasil ditambahkan ke galeri.');
    } catch {
      showNotice('err', 'Gagal menambahkan foto.');
    } finally {
      setSavingGal(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (id.startsWith('gal-')) {
      showNotice('err', 'Foto bawaan akan otomatis terganti saat Anda menambahkan foto baru.');
      return;
    }
    try {
      await deleteGalleryItem(id);
      await refreshContent();
      showNotice('ok', 'Foto berhasil dihapus.');
    } catch {
      showNotice('err', 'Gagal menghapus foto.');
    }
  };

  const handleAddNews = async (e: FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsSummary.trim() || !newsContent.trim()) {
      showNotice('err', 'Judul, ringkasan, dan isi berita wajib diisi.');
      return;
    }
    setSavingNews(true);
    try {
      await createNewsArticle({
        title: newsTitle,
        category: newsCategory,
        publishedDate: newsDate,
        authorName: newsAuthor,
        summary: newsSummary,
        content: newsContent,
        imageUrl: newsImageUrl,
      });
      setNewsTitle('');
      setNewsSummary('');
      setNewsContent('');
      setNewsImageUrl('');
      await refreshContent();
      showNotice('ok', 'Berita/artikel berhasil diterbitkan.');
    } catch {
      showNotice('err', 'Gagal menerbitkan berita.');
    } finally {
      setSavingNews(false);
    }
  };

  const handleAddAchievement = async (e: FormEvent) => {
    e.preventDefault();
    if (!achTitle.trim() || !achEvent.trim() || !achYear.trim()) {
      showNotice('err', 'Judul prestasi, nama kegiatan, dan tahun wajib diisi.');
      return;
    }
    setSavingAch(true);
    try {
      await createAchievement({
        title: achTitle,
        studentName: achStudent,
        eventName: achEvent,
        level: achLevel,
        year: achYear,
        description: achDesc,
        imageUrl: achImageUrl,
      });
      setAchTitle('');
      setAchStudent('');
      setAchEvent('');
      setAchDesc('');
      setAchImageUrl('');
      await refreshContent();
      showNotice('ok', 'Prestasi siswa berhasil ditambahkan.');
    } catch {
      showNotice('err', 'Gagal menambahkan prestasi.');
    } finally {
      setSavingAch(false);
    }
  };

  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    if (!testName.trim() || testQuote.trim().length < 10) {
      showNotice('err', 'Nama dan isi testimoni (minimal 10 karakter) wajib diisi.');
      return;
    }
    setSavingTest(true);
    try {
      await createTestimonial({
        name: testName,
        role: testRole,
        quote: testQuote,
        isSample: false,
      });
      setTestName('');
      setTestQuote('');
      await refreshContent();
      showNotice('ok', 'Testimoni berhasil ditambahkan.');
    } catch {
      showNotice('err', 'Gagal menambahkan testimoni.');
    } finally {
      setSavingTest(false);
    }
  };

  const handleStatusChange = async (id: string, nextStatus: RegistrationStatus) => {
    try {
      await updateRegistrationStatus(id, nextStatus);
      setRegistrations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r))
      );
      showNotice('ok', 'Status pendaftar diperbarui.');
    } catch {
      showNotice('err', 'Gagal memperbarui status.');
    }
  };

  const handleDeleteReg = async (id: string) => {
    try {
      await deleteRegistration(id);
      setRegistrations((prev) => prev.filter((r) => r.id !== id));
      showNotice('ok', 'Data pendaftaran dihapus.');
    } catch {
      showNotice('err', 'Gagal menghapus data pendaftaran.');
    }
  };

  const exportRegistrationsCsv = () => {
    const header = [
      'Nama Siswa',
      'Tempat Lahir',
      'Tanggal Lahir',
      'Jenis Kelamin',
      'Asal Sekolah',
      'Orang Tua/Wali',
      'WhatsApp',
      'Alamat',
      'Status',
    ];
    const rows = registrations.map((r) => [
      r.studentName,
      r.birthPlace,
      r.birthDate,
      r.gender,
      r.previousSchool,
      r.parentName,
      r.whatsapp,
      r.address,
      r.status,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pendaftar-spmb-lqbs.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredRegs =
    statusFilter === 'semua'
      ? registrations
      : registrations.filter((r) => r.status === statusFilter);

  // Loading auth gate
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#FAFBF9] flex items-center justify-center p-6">
        <p className="text-sm text-[#43574F]">Memeriksa sesi autentikasi...</p>
      </div>
    );
  }

  // Unauthenticated or non-admin screen
  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#FAFBF9] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-[#DCE4E0] rounded-sm p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-6">
            <SchoolLogo logoUrl={school.logoUrl} size="md" tone="dark" />
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C6B23]">
                Dashboard Administrator
              </p>
              <h1 className="font-display text-2xl font-semibold text-[#0A3B2C] leading-tight">
                {school.shortName}
              </h1>
            </div>
          </div>

          <div className="py-5 border-y border-[#DCE4E0]">
            {!user ? (
              <>
                <div className="flex items-center gap-2 text-[#0A3B2C] font-semibold text-sm mb-2">
                  <Lock className="w-4 h-4 text-[#8C6B23]" />
                  <span>Masuk sebagai Administrator</span>
                </div>
                <p className="text-sm text-[#43574F] leading-relaxed">
                  Gunakan akun Google resmi pengelola sekolah yang telah terdaftar untuk mengelola
                  profil, galeri foto, berita, prestasi, informasi SPMB, dan data pendaftar.
                </p>
                <p className="text-xs text-[#647870] mt-3">
                  Admin awal terdaftar: <span className="font-medium">{BOOTSTRAPPED_ADMIN_EMAIL}</span>
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-red-800">Akses Tidak Diizinkan</p>
                <p className="text-sm text-[#43574F] mt-1 leading-relaxed">
                  Akun <strong>{user.email}</strong> tidak memiliki izin administrator untuk
                  mengelola website ini.
                </p>
              </>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-3">
            {!user ? (
              <button
                type="button"
                onClick={handleLogin}
                disabled={authLoading}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm transition-colors disabled:opacity-60 cursor-pointer"
              >
                {authLoading ? 'Membuka Masuk Google...' : 'Masuk dengan Google'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void logout()}
                className="w-full py-3 px-4 text-sm font-semibold text-red-800 bg-red-50 hover:bg-red-100 border border-red-200 rounded-sm cursor-pointer"
              >
                Keluar dari Akun Ini
              </button>
            )}

            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-[#43574F] hover:text-[#0A3B2C] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Website Sekolah
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBF9]">
      {/* Admin Top Header */}
      <div className="bg-[#0A3B2C] text-white border-b border-[#C59F4D]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <SchoolLogo logoUrl={school.logoUrl} size="md" tone="light" />
            <div>
              <h1 className="font-display text-2xl font-semibold text-white leading-tight">
                Dashboard Administrator
              </h1>
              <p className="text-xs text-[#E6D3A3] mt-0.5">
                {user.email}
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {school.schoolName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white border border-white/40 hover:bg-white/10 rounded-sm cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Lihat Website
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#06281E] bg-[#C59F4D] hover:bg-[#D5B263] rounded-sm cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {notice && (
          <div
            role="status"
            className={`mb-6 px-4 py-3 rounded-sm text-sm border ${
              notice.type === 'ok'
                ? 'bg-[#E9F1ED] border-[#0F5A43]/30 text-[#0A3B2C]'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            {notice.text}
          </div>
        )}

        {/* Tab Bar */}
        <div
          className="flex flex-wrap gap-1.5 pb-6 border-b border-[#DCE4E0]"
          role="tablist"
          aria-label="Menu administrator"
        >
          {TAB_ITEMS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0A3B2C] text-white'
                  : 'bg-white text-[#43574F] border border-[#DCE4E0] hover:border-[#0F5A43] hover:text-[#0A3B2C]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: Pendaftar SPMB */}
        {activeTab === 'registrations' && (
          <div className="mt-8 space-y-6">
            <GoogleSheetsSyncPanel
              registrations={registrations}
              onNotice={showNotice}
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#0A3B2C]">
                  Data Pendaftar SPMB
                </h2>
                <p className="text-sm text-[#647870] tabular-nums">
                  Total {registrations.length} formulir masuk
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as 'semua' | RegistrationStatus)
                  }
                  className="px-3 py-2 text-xs font-medium bg-white border border-[#DCE4E0] rounded-sm"
                >
                  <option value="semua">Semua Status</option>
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => void loadRegistrations()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-[#DCE4E0] rounded-sm hover:bg-[#F2F6F4] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Muat Ulang
                </button>
                <button
                  type="button"
                  onClick={exportRegistrationsCsv}
                  disabled={registrations.length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0A3B2C] rounded-sm hover:bg-[#0F5A43] disabled:opacity-50 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Unduh CSV
                </button>
              </div>
            </div>

            {loadingRegs ? (
              <p className="text-sm text-[#647870]">Memuat data pendaftar...</p>
            ) : filteredRegs.length === 0 ? (
              <div className="bg-white border border-[#DCE4E0] rounded-sm p-10 text-center">
                <p className="text-sm text-[#647870]">
                  Belum ada data pendaftar pada filter ini.
                </p>
              </div>
            ) : (
              <div className="bg-white border border-[#DCE4E0] rounded-sm overflow-x-auto">
                <table className="w-full text-sm text-left min-w-[820px]">
                  <thead className="bg-[#F2F6F4] border-b border-[#DCE4E0] text-xs font-semibold text-[#43574F]">
                    <tr>
                      <th className="px-4 py-3">Calon Siswa</th>
                      <th className="px-4 py-3">TTL &amp; Gender</th>
                      <th className="px-4 py-3">Asal Sekolah</th>
                      <th className="px-4 py-3">Orang Tua / WA</th>
                      <th className="px-4 py-3">Alamat</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE4E0]">
                    {filteredRegs.map((reg) => {
                      const waParent = buildWhatsappUrl(
                        reg.whatsapp,
                        `Assalamu'alaikum Bapak/Ibu ${reg.parentName}, kami dari panitia SPMB ${school.schoolName} menindaklanjuti pendaftaran ananda ${reg.studentName}.`
                      );
                      return (
                        <tr key={reg.id} className="hover:bg-[#FAFBF9]">
                          <td className="px-4 py-3 font-semibold text-[#11221B]">
                            {reg.studentName}
                          </td>
                          <td className="px-4 py-3 text-[#43574F] tabular-nums">
                            {reg.birthPlace}, {reg.birthDate}
                            <div className="text-xs text-[#647870]">{reg.gender}</div>
                          </td>
                          <td className="px-4 py-3 text-[#43574F]">{reg.previousSchool}</td>
                          <td className="px-4 py-3 text-[#43574F]">
                            <div>{reg.parentName}</div>
                            <a
                              href={waParent}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A3B2C] hover:underline tabular-nums mt-0.5"
                            >
                              <MessageCircle className="w-3 h-3" />
                              {reg.whatsapp}
                            </a>
                          </td>
                          <td className="px-4 py-3 text-xs text-[#43574F] max-w-[200px]">
                            {reg.address}
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={reg.status}
                              onChange={(e) =>
                                void handleStatusChange(
                                  reg.id,
                                  e.target.value as RegistrationStatus
                                )
                              }
                              className="px-2 py-1 text-xs border border-[#DCE4E0] rounded-sm bg-white"
                            >
                              {STATUS_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => void handleDeleteReg(reg.id)}
                              className="p-1.5 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer"
                              aria-label="Hapus pendaftaran"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Profil, Logo & Kontak */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveSchool} className="mt-8 space-y-8 max-w-4xl">
            <div className="bg-white border border-[#DCE4E0] rounded-sm p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0A3B2C] border-b border-[#DCE4E0] pb-3">
                Identitas &amp; Logo Resmi Sekolah
              </h2>

              <ImageField
                label="Logo Resmi Sekolah (Tampil di Header, Footer & Dashboard)"
                value={schoolDraft.logoUrl}
                onChange={(url) => setSchoolDraft({ ...schoolDraft, logoUrl: url })}
                maxWidth={400}
                helperText="Unggah file PNG/SVG/JPG transparan atau tempel tautan HTTPS logo resmi LQBS."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Nama Lengkap Sekolah</label>
                  <input
                    type="text"
                    required
                    value={schoolDraft.schoolName}
                    onChange={(e) =>
                      setSchoolDraft({ ...schoolDraft, schoolName: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Nama Pendek (Header)</label>
                  <input
                    type="text"
                    required
                    value={schoolDraft.shortName}
                    onChange={(e) =>
                      setSchoolDraft({ ...schoolDraft, shortName: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Tagline Utama</label>
                  <input
                    type="text"
                    required
                    value={schoolDraft.tagline}
                    onChange={(e) =>
                      setSchoolDraft({ ...schoolDraft, tagline: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tagline Footer</label>
                  <input
                    type="text"
                    value={schoolDraft.footerTagline}
                    onChange={(e) =>
                      setSchoolDraft({ ...schoolDraft, footerTagline: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Judul Hero</label>
                <input
                  type="text"
                  required
                  value={schoolDraft.heroTitle}
                  onChange={(e) =>
                    setSchoolDraft({ ...schoolDraft, heroTitle: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Subjudul Hero</label>
                <textarea
                  rows={2}
                  required
                  value={schoolDraft.heroSubtitle}
                  onChange={(e) =>
                    setSchoolDraft({ ...schoolDraft, heroSubtitle: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>

              <ImageField
                label="Foto Utama Hero"
                value={schoolDraft.heroImageUrl}
                onChange={(url) => setSchoolDraft({ ...schoolDraft, heroImageUrl: url })}
                maxWidth={1280}
              />
            </div>

            <div className="bg-white border border-[#DCE4E0] rounded-sm p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0A3B2C] border-b border-[#DCE4E0] pb-3">
                Sejarah, Visi, Misi &amp; Sambutan
              </h2>
              <div>
                <label className="block text-sm font-medium mb-1">Sejarah Singkat</label>
                <textarea
                  rows={4}
                  value={schoolDraft.history}
                  onChange={(e) => setSchoolDraft({ ...schoolDraft, history: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Visi Utama</label>
                <textarea
                  rows={2}
                  required
                  value={schoolDraft.vision}
                  onChange={(e) => setSchoolDraft({ ...schoolDraft, vision: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Misi Pendidikan (1 baris per poin)
                </label>
                <textarea
                  rows={4}
                  value={missionsText}
                  onChange={(e) => setMissionsText(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Tujuan Pendidikan (1 baris per poin)
                </label>
                <textarea
                  rows={4}
                  value={goalsText}
                  onChange={(e) => setGoalsText(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Nama Kepala Sekolah</label>
                  <input
                    type="text"
                    value={schoolDraft.principalName}
                    onChange={(e) =>
                      setSchoolDraft({ ...schoolDraft, principalName: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Jabatan Kepala Sekolah</label>
                  <input
                    type="text"
                    value={schoolDraft.principalTitle}
                    onChange={(e) =>
                      setSchoolDraft({ ...schoolDraft, principalTitle: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Sambutan Kepala Sekolah</label>
                <textarea
                  rows={4}
                  value={schoolDraft.principalGreeting}
                  onChange={(e) =>
                    setSchoolDraft({ ...schoolDraft, principalGreeting: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Lingkungan &amp; Budaya Pesantren
                </label>
                <textarea
                  rows={3}
                  value={schoolDraft.campusCulture}
                  onChange={(e) =>
                    setSchoolDraft({ ...schoolDraft, campusCulture: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">NPSN</label>
                <input
                  type="text"
                  value={schoolDraft.identityNpsn}
                  onChange={(e) =>
                    setSchoolDraft({ ...schoolDraft, identityNpsn: e.target.value })
                  }
                  className="w-full sm:max-w-xs px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm tabular-nums"
                />
              </div>
            </div>

            <div className="bg-white border border-[#DCE4E0] rounded-sm p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0A3B2C] border-b border-[#DCE4E0] pb-3">
                Kontak, Media Sosial &amp; Google Maps
              </h2>
              <div>
                <label className="block text-sm font-medium mb-1">Alamat Lengkap Sekolah</label>
                <textarea
                  rows={2}
                  value={schoolDraft.address}
                  onChange={(e) => setSchoolDraft({ ...schoolDraft, address: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Nomor WhatsApp Resmi (contoh: 081179731113)
                  </label>
                  <input
                    type="text"
                    value={schoolDraft.whatsapp}
                    onChange={(e) =>
                      setSchoolDraft({ ...schoolDraft, whatsapp: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email Resmi</label>
                  <input
                    type="email"
                    value={schoolDraft.email}
                    onChange={(e) => setSchoolDraft({ ...schoolDraft, email: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">URL Instagram</label>
                  <input
                    type="text"
                    value={schoolDraft.instagram}
                    onChange={(e) =>
                      setSchoolDraft({ ...schoolDraft, instagram: e.target.value })
                    }
                    placeholder="https://instagram.com/..."
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">URL Facebook</label>
                  <input
                    type="text"
                    value={schoolDraft.facebook}
                    onChange={(e) =>
                      setSchoolDraft({ ...schoolDraft, facebook: e.target.value })
                    }
                    placeholder="https://facebook.com/..."
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">URL TikTok</label>
                  <input
                    type="text"
                    value={schoolDraft.tiktok}
                    onChange={(e) => setSchoolDraft({ ...schoolDraft, tiktok: e.target.value })}
                    placeholder="https://tiktok.com/@..."
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">URL Google Maps Embed</label>
                <input
                  type="text"
                  value={schoolDraft.mapsEmbedUrl}
                  onChange={(e) =>
                    setSchoolDraft({ ...schoolDraft, mapsEmbedUrl: e.target.value })
                  }
                  placeholder="https://www.google.com/maps/embed?..."
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tautan Google Maps</label>
                <input
                  type="text"
                  value={schoolDraft.mapsLink}
                  onChange={(e) =>
                    setSchoolDraft({ ...schoolDraft, mapsLink: e.target.value })
                  }
                  placeholder="https://maps.app.goo.gl/..."
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingSchool}
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm cursor-pointer disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {savingSchool ? 'Menyimpan...' : 'Simpan Profil & Kontak'}
            </button>
          </form>
        )}

        {/* TAB 3: Info SPMB */}
        {activeTab === 'spmb' && (
          <form onSubmit={handleSaveSpmb} className="mt-8 max-w-3xl">
            <div className="bg-white border border-[#DCE4E0] rounded-sm p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-[#DCE4E0] pb-4">
                <h2 className="font-display text-2xl font-semibold text-[#0A3B2C]">
                  Pengaturan Informasi SPMB
                </h2>
                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={spmbDraft.isOpen}
                    onChange={(e) => setSpmbDraft({ ...spmbDraft, isOpen: e.target.checked })}
                    className="w-4 h-4 accent-[#0A3B2C]"
                  />
                  Pendaftaran Dibuka
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Judul SPMB</label>
                <input
                  type="text"
                  required
                  value={spmbDraft.title}
                  onChange={(e) => setSpmbDraft({ ...spmbDraft, title: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Subjudul</label>
                  <input
                    type="text"
                    required
                    value={spmbDraft.subtitle}
                    onChange={(e) => setSpmbDraft({ ...spmbDraft, subtitle: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tahun Ajaran</label>
                  <input
                    type="text"
                    value={spmbDraft.academicYear}
                    onChange={(e) =>
                      setSpmbDraft({ ...spmbDraft, academicYear: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Ringkasan Informasi</label>
                <textarea
                  rows={3}
                  value={spmbDraft.overview}
                  onChange={(e) => setSpmbDraft({ ...spmbDraft, overview: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Persyaratan Calon Siswa (1 baris per syarat)
                </label>
                <textarea
                  rows={4}
                  value={reqText}
                  onChange={(e) => setReqText(e.target.value)}
                  placeholder="Fotokopi akta kelahiran&#10;Fotokopi kartu keluarga&#10;..."
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Alur Pendaftaran (1 baris per langkah)
                </label>
                <textarea
                  rows={4}
                  value={flowText}
                  onChange={(e) => setFlowText(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Jadwal Pendaftaran Resmi
                </label>
                <textarea
                  rows={3}
                  value={spmbDraft.scheduleInfo}
                  onChange={(e) =>
                    setSpmbDraft({ ...spmbDraft, scheduleInfo: e.target.value })
                  }
                  placeholder="Kosongkan jika belum dipublikasikan resmi."
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Informasi Biaya Pendidikan Resmi
                </label>
                <textarea
                  rows={3}
                  value={spmbDraft.feeInfo}
                  onChange={(e) => setSpmbDraft({ ...spmbDraft, feeInfo: e.target.value })}
                  placeholder="Kosongkan jika rincian biaya disampaikan langsung via panitia."
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Catatan Tambahan</label>
                <textarea
                  rows={2}
                  value={spmbDraft.note}
                  onChange={(e) => setSpmbDraft({ ...spmbDraft, note: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>

              <button
                type="submit"
                disabled={savingSpmb}
                className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                {savingSpmb ? 'Menyimpan...' : 'Simpan Informasi SPMB'}
              </button>
            </div>
          </form>
        )}

        {/* TAB 4: Galeri Foto */}
        {activeTab === 'gallery' && (
          <div className="mt-8 space-y-8">
            <form
              onSubmit={handleAddGallery}
              className="bg-white border border-[#DCE4E0] rounded-sm p-6 sm:p-8 max-w-3xl space-y-4"
            >
              <h2 className="font-display text-2xl font-semibold text-[#0A3B2C]">
                Tambah Foto Baru
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Judul Foto *</label>
                  <input
                    type="text"
                    required
                    value={galTitle}
                    onChange={(e) => setGalTitle(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Kategori</label>
                  <select
                    value={galCategory}
                    onChange={(e) => setGalCategory(e.target.value as GalleryCategory)}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm bg-white"
                  >
                    <option value="fasilitas">Fasilitas</option>
                    <option value="kegiatan">Kegiatan</option>
                    <option value="prestasi">Prestasi</option>
                    <option value="lingkungan">Lingkungan</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Tautkan ke Kartu Fasilitas Utama (Opsional)
                </label>
                <select
                  value={galFacilityKey}
                  onChange={(e) => setGalFacilityKey(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm bg-white"
                >
                  <option value="">Tidak ditautkan (hanya galeri)</option>
                  {DEFAULT_FACILITIES.map((f) => (
                    <option key={f.key} value={f.key}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Keterangan Singkat</label>
                <input
                  type="text"
                  value={galDesc}
                  onChange={(e) => setGalDesc(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <ImageField
                label="File Foto / URL *"
                value={galImageUrl}
                onChange={setGalImageUrl}
                maxWidth={960}
              />
              <button
                type="submit"
                disabled={savingGal}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {savingGal ? 'Mengunggah...' : 'Tambahkan ke Galeri'}
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#DCE4E0] rounded-sm overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#06281E]">
                    <SafeImage src={item.imageUrl} alt={item.title} fallbackTitle={item.title} />
                  </div>
                  <div className="p-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#647870] capitalize">{item.category}</p>
                      <p className="font-semibold text-sm text-[#11221B]">{item.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteGallery(item.id)}
                      className="p-1.5 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer shrink-0"
                      aria-label="Hapus foto"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Berita & Artikel */}
        {activeTab === 'news' && (
          <div className="mt-8 space-y-8">
            <form
              onSubmit={handleAddNews}
              className="bg-white border border-[#DCE4E0] rounded-sm p-6 sm:p-8 max-w-3xl space-y-4"
            >
              <h2 className="font-display text-2xl font-semibold text-[#0A3B2C]">
                Terbitkan Berita / Artikel
              </h2>
              <div>
                <label className="block text-sm font-medium mb-1">Judul *</label>
                <input
                  type="text"
                  required
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Kategori</label>
                  <select
                    value={newsCategory}
                    onChange={(e) => setNewsCategory(e.target.value as NewsCategory)}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm bg-white"
                  >
                    <option value="kegiatan">Kegiatan</option>
                    <option value="berita">Berita</option>
                    <option value="pengumuman">Pengumuman</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tanggal</label>
                  <input
                    type="date"
                    value={newsDate}
                    onChange={(e) => setNewsDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Penulis</label>
                  <input
                    type="text"
                    value={newsAuthor}
                    onChange={(e) => setNewsAuthor(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Ringkasan *</label>
                <textarea
                  rows={2}
                  required
                  value={newsSummary}
                  onChange={(e) => setNewsSummary(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Isi Artikel Lengkap *</label>
                <textarea
                  rows={6}
                  required
                  value={newsContent}
                  onChange={(e) => setNewsContent(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <ImageField
                label="Gambar Sampul (Opsional)"
                value={newsImageUrl}
                onChange={setNewsImageUrl}
                maxWidth={960}
              />
              <button
                type="submit"
                disabled={savingNews}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {savingNews ? 'Menerbitkan...' : 'Terbitkan Artikel'}
              </button>
            </form>

            <div className="space-y-3 max-w-3xl">
              {news.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#DCE4E0] rounded-sm p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[#647870] capitalize tabular-nums">
                      {item.category} · {item.publishedDate}
                    </p>
                    <p className="font-semibold text-[#11221B] mt-0.5">{item.title}</p>
                    <p className="text-sm text-[#43574F] mt-1">{item.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteNewsArticle(item.id);
                      await refreshContent();
                      showNotice('ok', 'Artikel dihapus.');
                    }}
                    className="p-1.5 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer shrink-0"
                    aria-label="Hapus artikel"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: Prestasi Siswa */}
        {activeTab === 'achievements' && (
          <div className="mt-8 space-y-8">
            <form
              onSubmit={handleAddAchievement}
              className="bg-white border border-[#DCE4E0] rounded-sm p-6 sm:p-8 max-w-3xl space-y-4"
            >
              <h2 className="font-display text-2xl font-semibold text-[#0A3B2C]">
                Tambah Prestasi Siswa
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Pencapaian / Juara *</label>
                  <input
                    type="text"
                    required
                    value={achTitle}
                    onChange={(e) => setAchTitle(e.target.value)}
                    placeholder="Contoh: Juara 1 Lomba Tahfidz"
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Nama Kegiatan / Lomba *</label>
                  <input
                    type="text"
                    required
                    value={achEvent}
                    onChange={(e) => setAchEvent(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Nama Santri / Tim</label>
                  <input
                    type="text"
                    value={achStudent}
                    onChange={(e) => setAchStudent(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tingkat</label>
                  <input
                    type="text"
                    value={achLevel}
                    onChange={(e) => setAchLevel(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tahun *</label>
                  <input
                    type="text"
                    required
                    value={achYear}
                    onChange={(e) => setAchYear(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Keterangan</label>
                <textarea
                  rows={2}
                  value={achDesc}
                  onChange={(e) => setAchDesc(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <ImageField
                label="Foto Dokumentasi (Opsional)"
                value={achImageUrl}
                onChange={setAchImageUrl}
                maxWidth={900}
              />
              <button
                type="submit"
                disabled={savingAch}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {savingAch ? 'Menyimpan...' : 'Tambahkan Prestasi'}
              </button>
            </form>

            <div className="space-y-3 max-w-3xl">
              {achievements.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#DCE4E0] rounded-sm p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[#647870] tabular-nums">
                      {item.level ? `${item.level} · ` : ''}
                      {item.year}
                    </p>
                    <p className="font-semibold text-[#11221B]">{item.title}</p>
                    <p className="text-sm text-[#43574F]">{item.eventName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteAchievement(item.id);
                      await refreshContent();
                      showNotice('ok', 'Prestasi dihapus.');
                    }}
                    className="p-1.5 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer shrink-0"
                    aria-label="Hapus prestasi"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: Testimoni */}
        {activeTab === 'testimonials' && (
          <div className="mt-8 space-y-8">
            <form
              onSubmit={handleAddTestimonial}
              className="bg-white border border-[#DCE4E0] rounded-sm p-6 sm:p-8 max-w-3xl space-y-4"
            >
              <h2 className="font-display text-2xl font-semibold text-[#0A3B2C]">
                Tambah Testimoni Asli
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Nama *</label>
                  <input
                    type="text"
                    required
                    value={testName}
                    onChange={(e) => setTestName(e.target.value)}
                    placeholder="Contoh: Ibu Rahma / Alumni Angkatan ..."
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Peran / Keterangan *</label>
                  <input
                    type="text"
                    required
                    value={testRole}
                    onChange={(e) => setTestRole(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Isi Testimoni *</label>
                <textarea
                  rows={3}
                  required
                  value={testQuote}
                  onChange={(e) => setTestQuote(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DCE4E0] rounded-sm"
                />
              </div>
              <button
                type="submit"
                disabled={savingTest}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {savingTest ? 'Menyimpan...' : 'Simpan Testimoni'}
              </button>
            </form>

            <div className="space-y-3 max-w-3xl">
              {testimonials.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#DCE4E0] rounded-sm p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold text-[#11221B]">{item.name}</p>
                    <p className="text-xs text-[#647870]">{item.role}</p>
                    <p className="text-sm text-[#43574F] mt-2">&ldquo;{item.quote}&rdquo;</p>
                  </div>
                  {!item.id.startsWith('sample-') && (
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteTestimonial(item.id);
                        await refreshContent();
                        showNotice('ok', 'Testimoni dihapus.');
                      }}
                      className="p-1.5 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer shrink-0"
                      aria-label="Hapus testimoni"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
