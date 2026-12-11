import favorites from '../../data/favorites.js';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';
import MenuCard from '../MenuCard.jsx';
import { Link } from 'react-router-dom';

function MenuSection() {
  return (
    <section
      id="menu"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
    >
      <ScrollReveal
        className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        animation="animate-fade-in-up animate-duration-900 animate-ease-out"
      >
        <div>
          <Badge className="mb-3 inline-flex rounded-full bg-red-100 px-3 py-1 text-red-800">
            Favorit Jajan Times
          </Badge>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Lagi pengen yang mana?</h2>
          <p className="mt-3 max-w-xl text-[#806756]">
            Ada camilan manis dan gurih yang siap bikin waktu santaimu makin seru.
          </p>
        </div>
        <Link
          to="/menu"
          className="shrink-0 inline-flex items-center gap-2 font-bold text-[#b32624] hover:text-[#85201c]"
        >
          Lihat lebih banyak <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </ScrollReveal>

      <ScrollReveal
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        animation="animate-fade-in-up animate-duration-1000 animate-ease-out animate-delay-150"
      >
        {favorites.map((item) => (
          <MenuCard key={item.name} item={item} />
        ))}
      </ScrollReveal>
    </section>
  );
}

export default MenuSection;
