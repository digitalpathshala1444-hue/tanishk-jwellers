import { ArrowRight, Phone } from 'lucide-react';
import { HERO_IMAGE, SHOWROOM_INFO } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onExploreBridal: () => void;
}

const TRUST_HIGHLIGHTS = [
  {
    title: '100% BIS Hallmarked',
    detail: 'Purity verified on every gold piece',
  },
  {
    title: 'Lifetime Exchange',
    detail: 'Transparent value at any Tanishq showroom',
  },
  {
    title: 'Sitapur Flagship',
    detail: 'Near NCC Chauraha, Vijaylakshmi Nagar',
  },
  {
    title: SHOWROOM_INFO.phoneDisplay,
    detail: 'Direct showroom desk · Open daily',
  },
];

export function Hero({ onExploreBridal }: HeroProps) {
  return (
    <section id="top" className="border-b border-[#E5DFD5] bg-[#FAF9F6]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-6 pb-10 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch">
          {/* Editorial copy column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <p className="text-[12.5px] sm:text-[13px] font-medium text-[#6B1424] tracking-[0.03em] mb-3">
                Sitapur Showroom <span aria-hidden="true" className="mx-1.5 text-[#B08D57]">·</span>{' '}
                NCC Chauraha, Vijaylakshmi Nagar
              </p>
              <h1
                className="font-display font-semibold text-[#1E1816] leading-[1.06] tracking-[-0.01em] max-w-[14ch]"
                style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.1rem)', textWrap: 'balance' }}
              >
                Timeless Gold &amp; Bridal Craftsmanship
              </h1>
              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#5E544F] max-w-[44ch]">
                Discover hallmarked 22KT antique Kundan sets, temple harams, carved bangles, and
                certified solitaire diamonds crafted for weddings and everyday milestones in
                Sitapur.
              </p>
            </div>

            <div className="mt-6 pt-1">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href="#collections"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[14px] font-medium text-[#FAF9F6] bg-[#6B1424] hover:bg-[#4F0E1A] rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onExploreBridal}
                  className="inline-flex items-center justify-center px-5 py-3.5 text-[14px] font-medium text-[#1E1816] hover:text-[#6B1424] border border-[#D4CCC0] hover:border-[#6B1424] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  View Bridal Edit
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#5E544F]">
                <a
                  href={SHOWROOM_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-medium text-[#1E1816] hover:text-[#6B1424] transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#6B1424]" aria-hidden="true" />
                  <span>Call {SHOWROOM_INFO.phoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-[#C7BEB2]">
                  ·
                </span>
                <a
                  href="#book-visit"
                  className="hover:text-[#6B1424] underline underline-offset-4 decoration-[#B08D57] transition-colors"
                >
                  Book a private viewing
                </a>
              </div>
            </div>
          </div>

          {/* Dominant hero visual column */}
          <div className="lg:col-span-7 relative bg-[#F3F0EA] overflow-hidden aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[460px]">
            <SafeImage
              src={HERO_IMAGE}
              alt="Bridal 22K gold Kundan polki choker necklace and matching chandelier jhumka earrings on maroon raw silk and travertine stone"
              className="w-full h-full object-cover"
              fallbackLabel="Rivaah Bridal Heritage Set"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1816]/85 via-[#1E1816]/35 to-transparent px-5 sm:px-6 py-4 sm:py-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11.5px] sm:text-[12px] text-[#FAF9F6]/85 tracking-[0.04em]">
                  Rivaah Bridal Edition
                </p>
                <p className="font-display text-[20px] sm:text-[26px] font-medium text-[#FAF9F6] leading-tight">
                  Avadh Heirloom Kundan Set
                </p>
              </div>
              <a
                href="#collections"
                className="text-[12.5px] sm:text-[13px] font-medium text-[#FAF9F6] underline underline-offset-4 decoration-[#D8BE8C] hover:text-[#EEDBB6] whitespace-nowrap shrink-0"
              >
                Shop edit
              </a>
            </div>
          </div>
        </div>

        {/* Full-width 4-column trust strip below hero split */}
        <div className="mt-12 pt-8 border-t border-[#E5DFD5] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_HIGHLIGHTS.map((item) => (
            <div key={item.title}>
              <p className="font-display text-[20px] font-semibold text-[#1E1816] tabular-nums leading-snug">
                {item.title}
              </p>
              <p className="mt-1 text-[13px] text-[#5E544F] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
