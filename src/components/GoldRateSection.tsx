import { useState } from 'react';
import { GOLD_RATES, RATE_BY_PURITY } from '../data/catalog';
import type { MetalPurity } from '../types/jewellery';
import { calculatePriceBreakdown, formatInr } from '../utils/jewellery';

export function GoldRateSection() {
  const [selectedPurity, setSelectedPurity] = useState<MetalPurity>('22KT Gold');
  const [weightGrams, setWeightGrams] = useState<number>(10);
  const [makingPercent, setMakingPercent] = useState<number>(14);

  const estimate = calculatePriceBreakdown(
    weightGrams,
    RATE_BY_PURITY[selectedPurity],
    makingPercent,
    0,
  );

  return (
    <section id="gold-rate" className="py-16 lg:py-20 bg-[#F3F0EA] border-b border-[#E5DFD5]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Illustrative Rates Table */}
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#6B1424] tracking-[0.04em] mb-2">
              Transparent Pricing
            </p>
            <h2
              className="font-display font-semibold text-[#1E1816] leading-[1.12]"
              style={{ fontSize: 'clamp(2rem, 3vw, 2.6rem)', textWrap: 'balance' }}
            >
              Today&apos;s Gold &amp; Silver Rates
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5E544F] max-w-[52ch]">
              Indicative Sitapur showroom rates per gram for planning your purchase. Final billing
              reflects the live counter rate at the time of purchase or reservation.
            </p>

            <div className="mt-8 border-t border-[#D8D0C3]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D8D0C3] text-[12px] font-medium text-[#5E544F]">
                    <th className="py-3 pr-4">Metal Purity</th>
                    <th className="py-3 px-4 text-right">Per 1 Gram</th>
                    <th className="py-3 pl-4 text-right">Per 10 Grams</th>
                  </tr>
                </thead>
                <tbody>
                  {GOLD_RATES.map((row) => (
                    <tr
                      key={row.purity}
                      className="border-b border-[#E2DBD0] hover:bg-[#FAF9F6]/60 transition-colors"
                    >
                      <td className="py-4 pr-4">
                        <p className="text-[15px] font-semibold text-[#1E1816]">{row.purity}</p>
                        <p className="text-[12px] text-[#5E544F]">
                          {row.label}
                          <span aria-hidden="true" className="mx-1.5 text-[#B08D57]">
                            ·
                          </span>
                          <span>{row.changeLabel}</span>
                        </p>
                      </td>
                      <td className="py-4 px-4 text-right text-[15px] font-medium text-[#1E1816] tabular-nums whitespace-nowrap">
                        {formatInr(row.ratePerGramInr)}
                      </td>
                      <td className="py-4 pl-4 text-right text-[15px] font-semibold text-[#6B1424] tabular-nums whitespace-nowrap">
                        {formatInr(row.ratePerGramInr * 10)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-[12px] text-[#6E635D]">
              Illustrative demo rates shown above. Confirm exact billing rates by calling 91344 144.
            </p>
          </div>

          {/* Right column: Interactive Jewellery Price Estimator */}
          <div className="lg:col-span-6 bg-[#FAF9F6] border border-[#E2DBD0] p-6 sm:p-8">
            <h3 className="font-display text-[26px] font-semibold text-[#1E1816] leading-tight">
              Jewellery Price Estimator
            </h3>
            <p className="mt-1.5 text-[14px] text-[#5E544F]">
              Estimate the cost of a custom gold or silver piece including making charges and 3%
              GST.
            </p>

            <div className="mt-6 space-y-5">
              {/* Purity selector */}
              <div>
                <label
                  htmlFor="estimator-purity"
                  className="block text-[13px] font-medium text-[#1E1816] mb-1.5"
                >
                  Select Metal Purity
                </label>
                <select
                  id="estimator-purity"
                  value={selectedPurity}
                  onChange={(e) => setSelectedPurity(e.target.value as MetalPurity)}
                  className="w-full h-11 px-3 text-[14px] bg-white border border-[#DED7CC] rounded-sm text-[#1E1816] focus:border-[#6B1424] focus:outline-none cursor-pointer"
                >
                  {GOLD_RATES.map((row) => (
                    <option key={row.purity} value={row.purity}>
                      {row.purity} ({formatInr(row.ratePerGramInr)} / g)
                    </option>
                  ))}
                </select>
              </div>

              {/* Weight & making sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="estimator-weight"
                      className="text-[13px] font-medium text-[#1E1816]"
                    >
                      Net Weight
                    </label>
                    <span className="text-[13px] font-semibold text-[#6B1424] tabular-nums">
                      {weightGrams} g
                    </span>
                  </div>
                  <input
                    id="estimator-weight"
                    type="range"
                    min={1}
                    max={100}
                    step={1}
                    value={weightGrams}
                    onChange={(e) => setWeightGrams(Number(e.target.value))}
                    className="w-full accent-[#6B1424] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#7D726C] mt-1 tabular-nums">
                    <span>1 g</span>
                    <span>50 g</span>
                    <span>100 g</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="estimator-making"
                      className="text-[13px] font-medium text-[#1E1816]"
                    >
                      Making Charge
                    </label>
                    <span className="text-[13px] font-semibold text-[#6B1424] tabular-nums">
                      {makingPercent}%
                    </span>
                  </div>
                  <input
                    id="estimator-making"
                    type="range"
                    min={6}
                    max={25}
                    step={1}
                    value={makingPercent}
                    onChange={(e) => setMakingPercent(Number(e.target.value))}
                    className="w-full accent-[#6B1424] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#7D726C] mt-1 tabular-nums">
                    <span>6%</span>
                    <span>15%</span>
                    <span>25%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live estimate breakdown */}
            <dl className="mt-7 pt-5 border-t border-[#E5DFD5] space-y-2.5 text-[14px]">
              <div className="flex items-center justify-between">
                <dt className="text-[#5E544F]">
                  Metal Value ({weightGrams} g × {formatInr(RATE_BY_PURITY[selectedPurity])})
                </dt>
                <dd className="font-medium text-[#1E1816] tabular-nums">
                  {formatInr(estimate.metalValue)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#5E544F]">Making Charges ({makingPercent}%)</dt>
                <dd className="font-medium text-[#1E1816] tabular-nums">
                  {formatInr(estimate.makingCharge)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#5E544F]">GST (3%)</dt>
                <dd className="font-medium text-[#1E1816] tabular-nums">
                  {formatInr(estimate.gstAmount)}
                </dd>
              </div>
              <div className="pt-3 mt-3 border-t border-[#E5DFD5] flex items-baseline justify-between">
                <dt className="font-medium text-[#1E1816]">Estimated Total</dt>
                <dd
                  data-testid="estimator-total"
                  className="font-display text-[30px] font-semibold text-[#6B1424] tabular-nums leading-none"
                >
                  {formatInr(estimate.totalPrice)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
