import { Badge } from '@/components/ui/badge';
import kitchenMenu from '../../assets/kitchen-menu.jpg';
import ScrollReveal from './ScrollReveal.jsx';
import { Link } from 'react-router-dom';

function HotKitchenSection() {
  return (
    <section className="bg-[#68251f] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
        <ScrollReveal animation="animate-fade-in-up animate-duration-1000 animate-ease-out">
          <Badge className="mb-4 inline-flex rounded-full px-3 py-1 text-[#68251f]">
            Yang gurih juga ada!
          </Badge>
          <h2 className="text-3xl font-black leading-tight sm:text-4xl">
            Nikmati sajian gurih di setiap momen santaimu.
          </h2>
          <p className="mt-4 max-w-lg leading-7 text-white/75">
            Temukan sajian gurih dengan rasa istimewa dan kehangatan yang pas untuk menemani waktu
            santai, obrolan seru, atau momen berkumpul bersama.
            {/* Nikmati perpaduan rasa gurih, creamy, dan keju yang lumer di setiap gigitan—teman
            sempurna untuk menemani santaimu kapan saja. */}
          </p>
          <Link
            to="https://wa.me/6289667723845"
            target="_blank"
            rel="noreferrer"
            color="yellow"
            className="mt-7 rounded-full !bg-[#f6c94e] px-5 py-1 font-bold !text-[#54251d] hover:!bg-[#ffdc72]"
          >
            Pesan sekarang{' '}
            <span aria-hidden="true" className="ml-2">
              ↗
            </span>
          </Link>
        </ScrollReveal>
        <ScrollReveal
          className="overflow-hidden rounded-[1.75rem] border-4 border-white/15 bg-white p-2 shadow-2xl"
          animation="animate-fade-in-right animate-duration-1000 animate-ease-out animate-delay-150"
        >
          <img
            src={kitchenMenu}
            alt="Menu hot kitchen Jajan Times: mie mentai dan dimsum keju"
            className="max-h-[460px] w-full rounded-2xl object-cover object-[50%_44%] sm:object-center"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}

export default HotKitchenSection;
