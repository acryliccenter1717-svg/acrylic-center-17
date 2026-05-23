export default function GadaiBPKBWebsite() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-transparent blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/20 text-green-300 px-5 py-2 rounded-full text-sm mb-6">
              ⚡ Proses Cepat • Aman • Terpercaya
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Gadai <span className="text-cyan-400">BPKB</span>
              <br />
              Motor & Mobil
            </h1>

            <p className="text-slate-300 text-lg leading-8 mb-8 max-w-xl">
              Solusi pinjaman dana cepat dengan jaminan BPKB motor dan mobil.
              Proses mudah, bunga ringan, kendaraan tetap dipakai.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/628212348234"
                className="bg-green-500 hover:bg-green-400 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-2xl shadow-green-500/20"
              >
                Chat WhatsApp
              </a>

              <a
                href="#layanan"
                className="border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-slate-900 transition px-8 py-4 rounded-2xl text-lg font-semibold"
              >
                Lihat Layanan
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-10 max-w-lg">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <h3 className="text-3xl font-bold text-cyan-400">5000+</h3>
                <p className="text-slate-400 text-sm">Pelanggan</p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <h3 className="text-3xl font-bold text-cyan-400">24 Jam</h3>
                <p className="text-slate-400 text-sm">Respon Cepat</p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <h3 className="text-3xl font-bold text-cyan-400">100%</h3>
                <p className="text-slate-400 text-sm">Aman</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>

            <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
                alt="Mobil"
                className="rounded-3xl h-[420px] w-full object-cover"
              />

              <div className="absolute bottom-10 left-10 right-10 bg-slate-950/70 backdrop-blur-md border border-white/10 rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Mulai dari</p>
                    <h3 className="text-3xl font-bold">Rp 5 Juta</h3>
                  </div>

                  <div className="text-green-400 text-5xl">
                    💰
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="layanan" className="py-24 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Layanan Kami</h2>
            <p className="text-slate-400 text-lg">
              Pinjaman cepat dengan proses profesional.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '🏍️',
                title: 'Gadai Motor',
                desc: 'Motor tetap dipakai dan proses cepat cair.',
              },
              {
                icon: '🚗',
                title: 'Gadai Mobil',
                desc: 'Pinjaman besar dengan tenor fleksibel.',
              },
              {
                icon: '⚡',
                title: 'Pencairan Cepat',
                desc: 'Dana cair di hari yang sama.',
              },
              {
                icon: '🔒',
                title: 'Aman & Legal',
                desc: 'Dokumen aman dan terpercaya.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group bg-white/5 hover:bg-cyan-500/10 transition-all duration-300 border border-white/10 rounded-3xl p-8 hover:-translate-y-2"
              >
                <div className="text-6xl mb-5">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-7">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIMULASI */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[40px] p-10 md:p-16 shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold leading-tight mb-6">
                Butuh Dana Cepat?
              </h2>

              <p className="text-white/80 text-lg leading-8 mb-8">
                Konsultasikan kebutuhan pinjaman Anda sekarang juga.
                Tim kami siap membantu proses pengajuan dengan cepat.
              </p>

              <a
                href="https://wa.me/628212348234"
                className="inline-block bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition"
              >
                Ajukan Sekarang
              </a>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
              <div className="space-y-6">
                <div>
                  <p className="text-white/70 mb-2">✔ Persyaratan Mudah</p>
                  <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-[95%] h-full bg-white rounded-full"></div>
                  </div>
                </div>

                <div>
                  <p className="text-white/70 mb-2">✔ Approval Cepat</p>
                  <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-[90%] h-full bg-white rounded-full"></div>
                  </div>
                </div>

                <div>
                  <p className="text-white/70 mb-2">✔ Dana Cair</p>
                  <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-[98%] h-full bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KONTAK */}
      <section className="py-24 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            Hubungi Kami
          </h2>

          <p className="text-slate-400 text-lg mb-10 leading-8">
            Konsultasi GRATIS untuk kebutuhan dana Anda.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <div className="text-5xl mb-4">📍</div>
              <h3 className="text-2xl font-bold mb-3">Alamat</h3>
              <p className="text-slate-400">Cakung, Jakarta Timur</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-2xl font-bold mb-3">WhatsApp</h3>
              <p className="text-slate-400">+62 821-2348-234</p>
            </div>
          </div>

          <a
            href="https://wa.me/628212348234"
            className="inline-block bg-green-500 hover:bg-green-400 transition px-10 py-5 rounded-2xl text-xl font-bold shadow-2xl shadow-green-500/20"
          >
            Chat via WhatsApp
          </a>
        </div>
      </section>

      {/* FLOATING BUTTON */}
      <a
        href="https://wa.me/628212348234"
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-green-500 flex items-center justify-center text-3xl shadow-2xl animate-bounce"
      >
        💬
      </a>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-slate-500">
        © 2026 Gadai BPKB Motor & Mobil — Cakung Jakarta Timur
      </footer>
    </div>
  )
}
