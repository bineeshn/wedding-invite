import React from 'react';
import { ChevronDown } from 'lucide-react';
import heroTopBaseImg from '../../assets/hero4-top-base.webp';
import heroGarlandLeftImg from '../../assets/hero4-garland-left.webp';
import heroGarlandRightImg from '../../assets/hero4-garland-right.webp';
import heroBottomImg from '../../assets/hero4-bottom-v2.webp';
import { COUPLE } from '../../config/weddingConfig';
import { CrimsonFloralDivider } from '../Ornaments';

export default function HeroSection({ onScrollNext }) {
  return (
    <section
      id="section-home"
      className="relative min-h-[100dvh] flex flex-col justify-between items-center text-center"
    >
      {/* Top Botanical Header Image with seamless swaying jasmine garlands */}
      <div className="w-full relative overflow-hidden">
        <img
          src={heroTopBaseImg}
          alt="Traditional Kerala mango leaves, jasmine garlands, and hanging brass lamp"
          className="w-full h-auto block select-none pointer-events-none"
        />
        <img
          src={heroGarlandLeftImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-auto block select-none pointer-events-none garland-sway-left"
        />
        <img
          src={heroGarlandRightImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-auto block select-none pointer-events-none garland-sway-right"
        />
      </div>

      {/* Center Invitation Typography */}
      <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 z-10 w-full px-6 py-2 flex flex-col items-center overflow-hidden">
        <CrimsonFloralDivider className="mb-3.5" />

        <p className="font-serif-classic uppercase text-[clamp(12px,1.7dvh,14.5px)] tracking-[0.24em] text-[#49352C] leading-[1.82] font-semibold">
          YOU ARE
          <br />
          CORDIALLY INVITED
          <br />
          TO THE
        </p>

        <h2 className="font-script text-[clamp(50px,7.2dvh,64px)] text-[#861D2A] leading-[0.98] mt-1 mb-1">
          Wedding
        </h2>

        {/* Gold Interlocking Rings Divider */}
        <div className="flex items-center justify-center gap-2.5 w-[56%] max-w-[210px] my-1.5" aria-hidden="true">
          <span className="kerala-rule-left" />
          <svg viewBox="0 0 36 22" className="w-8 h-5 shrink-0" fill="none">
            <circle cx="13.5" cy="11.5" r="7.2" stroke="#B58A43" strokeWidth="1.8" />
            <circle cx="13.5" cy="11.5" r="5.6" stroke="#D6B77A" strokeWidth="0.65" opacity="0.8" />
            <circle cx="22.5" cy="10.5" r="7.2" stroke="#B58A43" strokeWidth="1.8" />
            <circle cx="22.5" cy="10.5" r="5.6" stroke="#D6B77A" strokeWidth="0.65" opacity="0.8" />
          </svg>
          <span className="kerala-rule-right" />
        </div>

        <p className="font-serif-classic uppercase text-[clamp(11px,1.45dvh,12.5px)] tracking-[0.28em] text-[#49352C] mt-1.5 mb-1.5 font-semibold">
          CELEBRATION OF
        </p>

        <h1 className="font-display font-semibold text-[clamp(36px,5.1dvh,44px)] text-[#861D2A] tracking-[0.015em] leading-[1.06]">
          {COUPLE.bride}
        </h1>

        <div className="flex items-center justify-center gap-3 w-[44%] max-w-[165px] my-1">
          <span className="font-serif-classic italic text-[24px] text-[#B58A43] leading-none">
            &amp;
          </span>
        </div>

        <h1 className="font-display font-semibold text-[clamp(36px,5.1dvh,44px)] text-[#861D2A] tracking-[0.015em] leading-[1.06]">
          {COUPLE.groom}
        </h1>

        <CrimsonFloralDivider className="mt-4" />
      </div>

      {/* Bottom Kerala Heritage Architecture Image + Scroll Button */}
      <div className="relative z-0 w-full mt-2 flex flex-col items-center">
        <img
          src={heroBottomImg}
          alt="Traditional Kerala heritage architecture and brass Nilavilakku"
          className="w-full h-auto block select-none pointer-events-none"
        />

        <button
          type="button"
          onClick={onScrollNext}
          aria-label="Scroll to Sacred Blessing"
          className="absolute bottom-[4.8%] left-1/2 -translate-x-1/2 w-[10%] min-w-[38px] max-w-[44px] aspect-square rounded-full bg-[#861D2A] hover:bg-[#9B2433] text-[#FBF7EF] border border-[#D6B77A]/60 flex items-center justify-center shadow-[0_5px_15px_rgba(134,29,42,0.34)] transition-colors cursor-pointer"
        >
          <ChevronDown className="w-5 h-5" strokeWidth={1.8} />
        </button>
      </div>
    </section>
  );
}
