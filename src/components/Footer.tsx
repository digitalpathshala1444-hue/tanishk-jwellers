import { SHOWROOM_INFO } from '../data/catalog';

export function Footer() {
  return (
    <footer className="bg-[#1E1816] text-[#E5DFD5] py-12 lg:py-14">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#3A302C]">
          <div className="md:col-span-5">
            <p className="font-display text-[30px] font-semibold tracking-[0.04em] text-[#FAF9F6] leading-none">
              {SHOWROOM_INFO.brandName}
            </p>
            <p className="mt-3 text-[14px] text-[#BFB5AC] leading-relaxed max-w-[38ch]">
              {SHOWROOM_INFO.addressLine1}
              <br />
              {SHOWROOM_INFO.addressLine2}
            </p>
            <p className="mt-3 text-[14px] text-[#FAF9F6] tabular-nums">
              Phone:{' '}
              <a
                href={SHOWROOM_INFO.phoneHref}
                className="underline underline-offset-4 decoration-[#B08D57] hover:text-[#EEDBB6]"
              >
                {SHOWROOM_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[13px] font-semibold text-[#FAF9F6] mb-3 font-sans">
              Showroom Hours
            </h3>
            <p className="text-[14px] text-[#BFB5AC] tabular-nums leading-relaxed">
              Mon – Sat: {SHOWROOM_INFO.hoursWeekday}
              <br />
              Sunday: {SHOWROOM_INFO.hoursSunday}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[13px] font-semibold text-[#FAF9F6] mb-3 font-sans">Quick Links</h3>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[#BFB5AC]">
              <a href="#collections" className="hover:text-[#FAF9F6] transition-colors">
                Collections
              </a>
              <a href="#gold-rate" className="hover:text-[#FAF9F6] transition-colors">
                Gold Rate
              </a>
              <a href="#showroom" className="hover:text-[#FAF9F6] transition-colors">
                Showroom
              </a>
              <a href="#book-visit" className="hover:text-[#FAF9F6] transition-colors">
                Book Visit
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#9E938A]">
          <p>
            Demo Website · {SHOWROOM_INFO.brandName}, {SHOWROOM_INFO.locationShort}
          </p>
          <p>Illustrative pricing &amp; sample orders for demonstration purposes.</p>
        </div>
      </div>
    </footer>
  );
}
