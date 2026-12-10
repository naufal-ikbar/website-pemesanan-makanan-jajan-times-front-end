import { Clock3, MapPin, Navigation, Sparkles } from 'lucide-react';
import Footer from '../components/layout/Footer.jsx';

const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.9126379693225!2d107.6026715744367!3d-7.019554868762977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68eb0021a54a91%3A0x67b656af38c8da9b!2sJajan%20Times!5e0!3m2!1sid!2sid!4v1796895271207!5m2!1sid!2sid';

const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=-7.019554868762977%2C107.6026715744367';

export default function LocationPages() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fffaf2] text-[#3d2116]">
      <section className="relative isolate">
        <div className="absolute -left-24 top-8 -z-10 h-72 w-72 rounded-full bg-[#f7d88e]/35 blur-3xl" />
        <div className="absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#f2b7a0]/30 blur-3xl" />

        <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f0dfc7] bg-white/80 px-4 py-2 text-sm font-bold text-[#9b6b32] shadow-sm">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              Satu peta menuju jajanan favoritmu
            </span>
            <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
              Yuk, mampir ke <span className="text-[#b32624]">Jajan Times!</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#806756] sm:text-lg">
              Sudah kebayang mau jajan apa? Temukan lokasi kami di peta, lalu datang dan pilih
              camilan favoritmu yang dibuat fresh setiap hari.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <div className="overflow-hidden rounded-[2rem] border border-[#ead9c5] bg-white p-3 shadow-xl shadow-[#542d1d]/10 sm:p-5">
          <div className="relative overflow-hidden rounded-[1.4rem] bg-[#f5eadb]">
            <iframe
              title="Peta lokasi Jajan Times di Google Maps"
              src={mapEmbedUrl}
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block h-[360px] w-full sm:h-[450px] lg:h-[520px]"
            />
          </div>

          <div className="flex flex-col gap-5 px-2 pb-2 pt-5 sm:flex-row sm:items-center sm:justify-between sm:px-3 sm:pt-6">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fff1d2] text-[#b32624]">
                <MapPin aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-black text-[#542d1d]">Jajan Times</h2>
                <p className="mt-1 text-sm leading-6 text-[#806756]">
                  Buka peta untuk melihat lokasi kedai dan rute terbaik menuju ke sini.
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#92745e]">
                  <Clock3 aria-hidden="true" className="h-4 w-4 text-[#9b6b32]" />
                  Jam buka 13.00–19.00
                </p>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#b32624] px-6 py-3 font-bold text-white shadow-md shadow-[#7b211d]/20 transition hover:-translate-y-0.5 hover:bg-[#8f211f] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a62e] focus-visible:ring-offset-2"
            >
              <Navigation aria-hidden="true" className="h-4 w-4" />
              Petunjuk arah
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}