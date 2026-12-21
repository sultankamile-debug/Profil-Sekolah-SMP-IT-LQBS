import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSchool } from '../contexts/SchoolContext';
import { buildWhatsappUrl, formatSocialHandle } from '../lib/utils';

export function ContactSection() {
  const { school } = useSchool();

  const waLink = buildWhatsappUrl(
    school.whatsapp,
    `Assalamu'alaikum ${school.schoolName}, saya ingin bertanya informasi mengenai sekolah.`
  );

  const socials: { label: string; platform: 'instagram' | 'facebook' | 'tiktok'; url: string }[] = [
    { label: 'Instagram', platform: 'instagram', url: school.instagram },
    { label: 'Facebook', platform: 'facebook', url: school.facebook },
    { label: 'TikTok', platform: 'tiktok', url: school.tiktok },
  ];

  return (
    <section id="kontak" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C6B23] mb-3">
                Kontak &amp; Lokasi
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A3B2C] leading-[1.15]">
                Hubungi {school.schoolName}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#43574F]">
                Kami menyambut kunjungan silaturahmi serta pertanyaan seputar program pendidikan
                dan penerimaan santri baru.
              </p>

              <dl className="mt-8 space-y-5 border-t border-[#DCE4E0] pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#8C6B23] shrink-0 mt-0.5" strokeWidth={1.7} />
                  <div>
                    <dt className="text-xs font-medium text-[#647870]">Alamat Sekolah</dt>
                    <dd className="text-sm font-medium text-[#11221B] mt-0.5 leading-relaxed">
                      {school.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#8C6B23] shrink-0 mt-0.5" strokeWidth={1.7} />
                  <div>
                    <dt className="text-xs font-medium text-[#647870]">WhatsApp Resmi</dt>
                    <dd className="mt-0.5">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#0A3B2C] hover:underline tabular-nums"
                      >
                        {school.whatsapp}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#8C6B23] shrink-0 mt-0.5" strokeWidth={1.7} />
                  <div>
                    <dt className="text-xs font-medium text-[#647870]">Email Resmi</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${school.email}`}
                        className="text-sm font-medium text-[#11221B] hover:text-[#0A3B2C] hover:underline break-all"
                      >
                        {school.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 pt-6 border-t border-[#DCE4E0]">
                <p className="text-xs font-medium text-[#647870] mb-3">Media Sosial</p>
                <dl className="space-y-2.5 text-sm">
                  {socials.map((item) => {
                    const handle = formatSocialHandle(item.platform, item.url);
                    return (
                      <div key={item.label} className="flex items-baseline gap-2">
                        <dt className="text-xs text-[#647870] w-20 shrink-0">{item.label}</dt>
                        <dd>
                          {item.url ? (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[#0A3B2C] hover:text-[#0F5A43] underline underline-offset-4 decoration-[#C59F4D]"
                            >
                              {handle}
                            </a>
                          ) : (
                            <span className="text-[#647870]">belum diatur</span>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0A3B2C] hover:bg-[#0F5A43] rounded-sm transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat WhatsApp (+62811-7973-1113)</span>
              </a>
              {school.mapsLink && (
                <a
                  href={school.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A3B2C] border border-[#DCE4E0] hover:bg-[#F2F6F4] rounded-sm transition-colors min-h-[44px]"
                >
                  <ExternalLink className="w-4 h-4" />
                  Buka Google Maps
                </a>
              )}
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="lg:col-span-7 min-h-[380px] rounded-sm overflow-hidden border border-[#DCE4E0] bg-[#F2F6F4]">
            {school.mapsEmbedUrl ? (
              <iframe
                title={`Peta lokasi ${school.schoolName}`}
                src={school.mapsEmbedUrl}
                className="w-full h-full min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center p-8 text-center">
                <MapPin className="w-8 h-8 text-[#8C6B23] mb-3" />
                <p className="font-display text-xl font-semibold text-[#0A3B2C]">
                  Peta Lokasi Belum Diatur
                </p>
                <p className="text-sm text-[#647870] mt-1">
                  Tautan Google Maps embed dapat ditambahkan melalui Dashboard Administrator.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
