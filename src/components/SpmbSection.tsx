import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useSchool } from '../contexts/SchoolContext';
import { submitRegistration } from '../lib/schoolService';
import { buildWhatsappUrl } from '../lib/utils';

interface FormState {
  studentName: string;
  birthPlace: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  previousSchool: string;
  parentName: string;
  whatsapp: string;
  address: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  studentName: '',
  birthPlace: '',
  birthDate: '',
  gender: 'Laki-laki',
  previousSchool: '',
  parentName: '',
  whatsapp: '',
  address: '',
  notes: '',
};

export function SpmbSection() {
  const { school, spmb } = useSchool();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    id: string;
    studentName: string;
    parentName: string;
    whatsappUrl: string;
  } | null>(null);

  const consultWhatsappUrl = buildWhatsappUrl(
    school.whatsapp,
    `Assalamu'alaikum panitia SPMB ${school.schoolName}, saya ingin berkonsultasi mengenai pendaftaran peserta didik baru.`
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (form.studentName.trim().length < 2) {
      setErrorMsg('Mohon isi nama lengkap calon siswa.');
      return;
    }
    if (form.birthPlace.trim().length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(form.birthDate)) {
      setErrorMsg('Mohon isi tempat dan tanggal lahir yang valid.');
      return;
    }
    if (form.previousSchool.trim().length < 2) {
      setErrorMsg('Mohon isi asal sekolah calon siswa.');
      return;
    }
    if (form.parentName.trim().length < 2) {
      setErrorMsg('Mohon isi nama orang tua/wali.');
      return;
    }
    if (!/^[0-9+\-\s]{8,24}$/.test(form.whatsapp.trim())) {
      setErrorMsg('Mohon isi nomor WhatsApp yang valid (minimal 8 digit).');
      return;
    }
    if (form.address.trim().length < 5) {
      setErrorMsg('Mohon isi alamat tempat tinggal secara lengkap.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitRegistration({
        studentName: form.studentName,
        birthPlace: form.birthPlace,
        birthDate: form.birthDate,
        gender: form.gender,
        previousSchool: form.previousSchool,
        parentName: form.parentName,
        whatsapp: form.whatsapp,
        address: form.address,
        notes: form.notes,
      });

      const confirmMsg =
        `Assalamu'alaikum panitia SPMB ${school.schoolName}.\n\n` +
        `Saya telah mengisi formulir pendaftaran online dengan data:\n` +
        `• Nama Calon Siswa: ${form.studentName.trim()}\n` +
        `• TTL: ${form.birthPlace.trim()}, ${form.birthDate}\n` +
        `• Jenis Kelamin: ${form.gender}\n` +
        `• Asal Sekolah: ${form.previousSchool.trim()}\n` +
        `• Orang Tua/Wali: ${form.parentName.trim()}\n` +
        `• No. WhatsApp: ${form.whatsapp.trim()}\n` +
        `• Alamat: ${form.address.trim()}\n\n` +
        `Mohon informasi selanjutnya terkait persyaratan, jadwal, dan biaya pendaftaran. Terima kasih.`;

      setSubmittedData({
        id,
        studentName: form.studentName.trim(),
        parentName: form.parentName.trim(),
        whatsappUrl: buildWhatsappUrl(school.whatsapp, confirmMsg),
      });
      setForm(INITIAL_FORM);
    } catch (error) {
      console.error('Gagal mengirim pendaftaran:', error);
      setErrorMsg(
        'Pendaftaran belum berhasil disimpan. Silakan periksa koneksi internet Anda atau hubungi panitia melalui WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="spmb" className="bg-[#0A3B2C] islamic-lattice-dark text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#E6D3A3] mb-3">
            SPMB · {spmb.academicYear || 'Penerimaan Peserta Didik Baru'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-white leading-[1.15]">
            {spmb.title}
          </h2>
          <p className="mt-4 text-lg text-[#E6D3A3] font-medium">{spmb.subtitle}</p>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#E9F1ED]/90 max-w-2xl">
            {spmb.overview}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editable Information (No fabricated fees/schedules/requirements) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border-t border-[#C59F4D]/35 pt-6">
              <h3 className="font-display text-2xl font-semibold text-white mb-4">
                Alur Pendaftaran
              </h3>
              <ol className="space-y-3.5">
                {spmb.flowSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#E9F1ED]/90">
                    <span className="font-display text-lg font-semibold text-[#C59F4D] tabular-nums shrink-0 leading-snug">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-[#C59F4D]/35 pt-6">
              <h3 className="font-display text-2xl font-semibold text-white mb-3">
                Persyaratan Calon Siswa
              </h3>
              {spmb.requirements && spmb.requirements.length > 0 ? (
                <ul className="space-y-2 text-sm text-[#E9F1ED]/90 list-disc pl-5">
                  {spmb.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-relaxed text-[#E9F1ED]/80">
                  Rincian persyaratan berkas resmi dapat diperbarui melalui Dashboard Admin atau
                  ditanyakan langsung kepada panitia SPMB melalui WhatsApp.
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 border-t border-[#C59F4D]/35 pt-6">
              <div>
                <h3 className="font-display text-2xl font-semibold text-white mb-2">
                  Jadwal Pendaftaran
                </h3>
                <p className="text-sm leading-relaxed text-[#E9F1ED]/85 whitespace-pre-line">
                  {spmb.scheduleInfo
                    ? spmb.scheduleInfo
                    : 'Jadwal resmi gelombang pendaftaran dan seleksi dapat diperbarui administrator. Silakan konsultasikan jadwal terbaru via WhatsApp panitia.'}
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-white mb-2">
                  Informasi Biaya Pendidikan
                </h3>
                <p className="text-sm leading-relaxed text-[#E9F1ED]/85 whitespace-pre-line">
                  {spmb.feeInfo
                    ? spmb.feeInfo
                    : 'Rincian resmi biaya pendidikan tidak ditampilkan sembarangan dan akan disampaikan langsung oleh panitia SPMB sesuai ketentuan terbaru sekolah.'}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={consultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#06281E] bg-[#C59F4D] hover:bg-[#D5B263] rounded-sm transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                Konsultasi via WhatsApp
              </a>
            </div>

            {spmb.note && (
              <p className="text-xs leading-relaxed text-[#E6D3A3]/80">{spmb.note}</p>
            )}
          </div>

          {/* Right Column: Online Registration Form */}
          <div className="lg:col-span-7 bg-white text-[#11221B] rounded-sm p-6 sm:p-9 border border-[#DCE4E0]">
            <div className="mb-6 pb-5 border-b border-[#DCE4E0]">
              <h3 className="font-display text-3xl font-semibold text-[#0A3B2C]">
                Formulir Pendaftaran Online
              </h3>
              <p className="text-sm text-[#43574F] mt-1">
                Lengkapi data calon santri di bawah ini. Status penerimaan:{' '}
                <strong className="text-[#0A3B2C]">
                  {spmb.isOpen ? 'Dibuka' : 'Ditutup Sementara'}
                </strong>
                .
              </p>
            </div>

            {submittedData ? (
              <div className="py-6 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-sm bg-[#E9F1ED] text-[#0A3B2C] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display text-2xl font-semibold text-[#0A3B2C]">
                      Pendaftaran Berhasil Terkirim
                    </h4>
                    <p className="text-sm text-[#43574F] mt-1 leading-relaxed">
                      Terima kasih, Bapak/Ibu <strong>{submittedData.parentName}</strong>. Data
                      calon santri <strong>{submittedData.studentName}</strong> telah kami terima
                      (Kode: <span className="tabular-nums font-medium">{submittedData.id.slice(0, 8)}</span>).
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#43574F] bg-[#FAFBF9] border border-[#DCE4E0] rounded-sm p-4 leading-relaxed">
                  Data pendaftaran Anda telah tersimpan aman di sistem sekolah dan siap direkap
                  ke Google Sheets panitia SPMB. Langkah berikutnya: silakan konfirmasi pendaftaran
                  melalui WhatsApp panitia agar panitia dapat mengirimkan informasi resmi
                  persyaratan, jadwal, dan biaya.
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Konfirmasi ke WhatsApp Panitia
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex items-center px-5 py-3 text-sm font-semibold text-[#0A3B2C] border border-[#DCE4E0] hover:bg-[#F2F6F4] rounded-sm transition-colors min-h-[44px] cursor-pointer"
                  >
                    Daftarkan Siswa Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-sm bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="reg-student-name"
                    className="block text-sm font-medium text-[#11221B] mb-1.5"
                  >
                    Nama Lengkap Calon Siswa *
                  </label>
                  <input
                    id="reg-student-name"
                    type="text"
                    required
                    maxLength={120}
                    value={form.studentName}
                    onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                    placeholder="Contoh: Ahmad Fauzan"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4E0] rounded-sm bg-[#FAFBF9] focus:bg-white focus:border-[#0A3B2C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="reg-birth-place"
                      className="block text-sm font-medium text-[#11221B] mb-1.5"
                    >
                      Tempat Lahir *
                    </label>
                    <input
                      id="reg-birth-place"
                      type="text"
                      required
                      maxLength={80}
                      value={form.birthPlace}
                      onChange={(e) => setForm({ ...form, birthPlace: e.target.value })}
                      placeholder="Bandar Lampung"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4E0] rounded-sm bg-[#FAFBF9] focus:bg-white focus:border-[#0A3B2C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="reg-birth-date"
                      className="block text-sm font-medium text-[#11221B] mb-1.5"
                    >
                      Tanggal Lahir *
                    </label>
                    <input
                      id="reg-birth-date"
                      type="date"
                      required
                      value={form.birthDate}
                      onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4E0] rounded-sm bg-[#FAFBF9] focus:bg-white focus:border-[#0A3B2C] focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="reg-gender"
                      className="block text-sm font-medium text-[#11221B] mb-1.5"
                    >
                      Jenis Kelamin *
                    </label>
                    <select
                      id="reg-gender"
                      value={form.gender}
                      onChange={(e) =>
                        setForm({ ...form, gender: e.target.value as 'Laki-laki' | 'Perempuan' })
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4E0] rounded-sm bg-[#FAFBF9] focus:bg-white focus:border-[#0A3B2C] focus:outline-none"
                    >
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="reg-previous-school"
                      className="block text-sm font-medium text-[#11221B] mb-1.5"
                    >
                      Asal Sekolah *
                    </label>
                    <input
                      id="reg-previous-school"
                      type="text"
                      required
                      maxLength={120}
                      value={form.previousSchool}
                      onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                      placeholder="Nama SD / MI asal"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4E0] rounded-sm bg-[#FAFBF9] focus:bg-white focus:border-[#0A3B2C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="reg-parent-name"
                      className="block text-sm font-medium text-[#11221B] mb-1.5"
                    >
                      Nama Orang Tua / Wali *
                    </label>
                    <input
                      id="reg-parent-name"
                      type="text"
                      required
                      maxLength={120}
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      placeholder="Nama lengkap orang tua/wali"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4E0] rounded-sm bg-[#FAFBF9] focus:bg-white focus:border-[#0A3B2C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="reg-whatsapp"
                      className="block text-sm font-medium text-[#11221B] mb-1.5"
                    >
                      Nomor WhatsApp *
                    </label>
                    <input
                      id="reg-whatsapp"
                      type="tel"
                      required
                      maxLength={24}
                      value={form.whatsapp}
                      onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                      placeholder="0812xxxxxxxx"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4E0] rounded-sm bg-[#FAFBF9] focus:bg-white focus:border-[#0A3B2C] focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-address"
                    className="block text-sm font-medium text-[#11221B] mb-1.5"
                  >
                    Alamat Tempat Tinggal *
                  </label>
                  <textarea
                    id="reg-address"
                    required
                    rows={3}
                    maxLength={400}
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Jalan, desa/kelurahan, kecamatan, kabupaten/kota"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4E0] rounded-sm bg-[#FAFBF9] focus:bg-white focus:border-[#0A3B2C] focus:outline-none resize-y"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting || !spmb.isOpen}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] disabled:opacity-55 disabled:cursor-not-allowed rounded-sm transition-colors min-h-[46px] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {submitting
                        ? 'Mengirim Pendaftaran...'
                        : spmb.isOpen
                          ? 'Kirim Formulir Pendaftaran'
                          : 'Pendaftaran Sedang Ditutup'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
