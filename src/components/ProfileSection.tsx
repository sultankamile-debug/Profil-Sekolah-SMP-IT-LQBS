import { useSchool } from '../contexts/SchoolContext';
import { GeometricDivider } from './GeometricMark';

export function ProfileSection() {
  const { school } = useSchool();

  const identityRows = [
    { label: 'Nama Satuan Pendidikan', value: school.schoolName },
    { label: 'Tagline', value: school.tagline },
    { label: 'Status / Model', value: school.identityStatus },
    { label: 'Program Pendidikan', value: school.identityProgram },
    { label: 'NPSN', value: school.identityNpsn },
  ];

  return (
    <section id="profil" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#8C6B23] mb-3">
            Profil Sekolah
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0A3B2C] leading-[1.15]">
            Mengenal Lebih Dekat {school.schoolName}
          </h2>
        </div>

        {/* History + Principal Greeting (2-column balanced layout) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#11221B] mb-3">
                Sejarah Singkat
              </h3>
              <p className="text-[15.5px] leading-[1.75] text-[#43574F]">
                {school.history}
              </p>
            </div>

            <div className="pt-6 border-t border-[#DCE4E0]">
              <h3 className="font-display text-2xl font-semibold text-[#11221B] mb-3">
                Lingkungan Pendidikan &amp; Budaya Pesantren
              </h3>
              <p className="text-[15.5px] leading-[1.75] text-[#43574F]">
                {school.campusCulture}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-[#F2F6F4] p-7 sm:p-9 rounded-sm border border-[#DCE4E0]">
            <p className="text-xs font-semibold tracking-wider text-[#8C6B23] mb-2">
              Sambutan Kepala Sekolah
            </p>
            <p className="font-display text-2xl font-semibold text-[#0A3B2C] leading-snug mb-4">
              {school.principalName}
            </p>
            <p className="text-[15px] leading-[1.75] text-[#43574F]">
              {school.principalGreeting}
            </p>
            <div className="mt-6 pt-5 border-t border-[#DCE4E0]">
              <p className="text-sm font-semibold text-[#11221B]">
                {school.principalName}
              </p>
              <p className="text-xs text-[#647870] mt-0.5">{school.principalTitle}</p>
            </div>
          </aside>
        </div>

        {/* Signature Deep Emerald Vision Band */}
        <div className="mt-16 bg-[#0A3B2C] islamic-lattice-dark text-white rounded-sm px-6 py-12 sm:px-12 sm:py-16 text-center">
          <p className="text-xs font-semibold tracking-widest text-[#E6D3A3]">
            Visi Utama
          </p>
          <GeometricDivider tone="dark" />
          <blockquote className="font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold leading-[1.3] max-w-4xl mx-auto text-white tracking-wide">
            &ldquo;{school.vision}&rdquo;
          </blockquote>
        </div>

        {/* Missions, Goals & School Identity */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold text-[#0A3B2C] mb-5">
              Misi Pendidikan
            </h3>
            <ol className="space-y-4">
              {school.missions.map((mission, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#43574F]">
                  <span className="font-display text-lg font-semibold text-[#8C6B23] tabular-nums shrink-0 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{mission}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold text-[#0A3B2C] mb-5">
              Tujuan Pendidikan
            </h3>
            <ol className="space-y-4">
              {school.goals.map((goal, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#43574F]">
                  <span className="font-display text-lg font-semibold text-[#8C6B23] tabular-nums shrink-0 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold text-[#0A3B2C] mb-5">
              Identitas Sekolah
            </h3>
            <dl className="divide-y divide-[#DCE4E0] border-t border-b border-[#DCE4E0]">
              {identityRows.map((row) => (
                <div key={row.label} className="py-3.5 flex flex-col gap-0.5">
                  <dt className="text-xs text-[#647870]">{row.label}</dt>
                  <dd className="text-sm font-medium text-[#11221B] tabular-nums">
                    {row.value || '-'}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
