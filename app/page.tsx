export default function HomePage() {
  const cards = [
    {
      title: 'iş planı & hedefler',
      desc: 'aylık hedefler, odak alanları ve ilerleme takibi',
      stat: '12 aktif hedef',
    },
    {
      title: 'analiz merkezi',
      desc: 'kararlar, içgörüler, değerlendirmeler ve strateji notları',
      stat: '28 analiz kaydı',
    },
    {
      title: 'borsa portföyü',
      desc: 'pozisyonlar, izleme listesi, risk görünümü ve notlar',
      stat: '7 aktif varlık',
    },
    {
      title: 'kasa defteri',
      desc: 'gelir, gider, nakit akışı ve aylık özet',
      stat: 'bu ay +₺84.200',
    },
    {
      title: 'kişisel gelişim',
      desc: 'okuma listesi, öğrenme planı ve rutinler',
      stat: '4 aktif odak',
    },
    {
      title: 'fikir havuzu',
      desc: 'yeni iş fikirleri, ürün konseptleri ve not taslakları',
      stat: '19 fikir',
    },
  ];

  const quickStats = [
    { label: 'bugünkü görev', value: '9' },
    { label: 'yaklaşan takip', value: '4' },
    { label: 'aktif proje', value: '6' },
    { label: 'not birikimi', value: '148' },
  ];

  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold">
                ae
              </div>
              <div>
                <p className="text-sm text-white/50">kişisel saas</p>
                <h1 className="text-lg font-semibold">hayat os</h1>
              </div>
            </div>

            <nav className="space-y-6 text-sm">
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.22em] text-white/35">stratejik yönetim</p>
                <div className="space-y-2">
                  <div className="rounded-2xl bg-white/10 px-4 py-3">iş planı & hedefler</div>
                  <div className="rounded-2xl px-4 py-3 text-white/70 transition hover:bg-white/5 hover:text-white">analiz merkezi</div>
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.22em] text-white/35">finansal güç</p>
                <div className="space-y-2">
                  <div className="rounded-2xl px-4 py-3 text-white/70 transition hover:bg-white/5 hover:text-white">borsa portföyü</div>
                  <div className="rounded-2xl px-4 py-3 text-white/70 transition hover:bg-white/5 hover:text-white">kasa defteri</div>
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.22em] text-white/35">vizyon & gelişim</p>
                <div className="space-y-2">
                  <div className="rounded-2xl px-4 py-3 text-white/70 transition hover:bg-white/5 hover:text-white">kişisel gelişim</div>
                  <div className="rounded-2xl px-4 py-3 text-white/70 transition hover:bg-white/5 hover:text-white">fikir havuzu</div>
                </div>
              </div>
            </nav>
          </aside>

          <section className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-2xl shadow-black/20">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="mb-3 text-sm text-cyan-300">kişisel işletim sistemi</p>
                  <h2 className="text-3xl font-semibold tracking-tight lg:text-5xl">
                    hayatını, işini ve finansını
                    <span className="block text-white/65">tek merkezden yönet.</span>
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-6 text-white/60 lg:text-base">
                    bu ilk sürüm. sade, koyu ve premium bir panel yapısıyla; görevler, notlar, crm mantığı ve finans görünümü aynı sistemde birleşiyor.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 lg:w-[320px]">
                  {quickStats.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-2xl font-semibold">{item.value}</div>
                      <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/45">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {cards.map((card) => (
                <div key={card.title} className="group rounded-[26px] border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:bg-white/[0.06]">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold capitalize">{card.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-white/55">{card.desc}</p>
                    </div>
                    <div className="rounded-xl border border-white/10 px-3 py-1 text-xs text-white/45">modül</div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-sm text-white/45">durum</span>
                    <span className="text-sm font-medium text-cyan-300">{card.stat}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">bugün odak</h3>
                    <p className="mt-1 text-sm text-white/50">ana hareketler ve karar alanları</p>
                  </div>
                  <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:bg-white/10">
                    yeni kayıt
                  </button>
                </div>

                <div className="space-y-3">
                  {[
                    'q2 büyüme planı taslağını tamamla',
                    '3 önemli kişi için takip notu gir',
                    'nakit akışı görünümünü güncelle',
                    'haftalık karar günlüğünü doldur',
                  ].map((task, index) => (
                    <div key={task} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs text-white/65">
                          {index + 1}
                        </div>
                        <span className="text-sm text-white/85">{task}</span>
                      </div>
                      <span className="text-xs uppercase tracking-[0.18em] text-white/35">aktif</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5">
                <h3 className="text-xl font-semibold">sistem notu</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">
                  bir sonraki adımda bu ana ekranı canlı veriyle besleyeceğiz. görevler, kişiler, projeler ve finans kayıtları Google Sheets üzerinden okunacak.
                </p>

                <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-4 text-sm leading-6 text-cyan-100">
                  ilk canlı sürüm hedefi:
                  <ul className="mt-3 space-y-2 text-cyan-100/80">
                    <li>• dashboard</li>
                    <li>• görevler</li>
                    <li>• notlar</li>
                    <li>• kişisel crm</li>
                    <li>• finans paneli</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
