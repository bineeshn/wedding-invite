import React from 'react';
import { RotateCcw } from 'lucide-react';
import footerTopImg from '../../assets/ft-top-v1.webp';
import footerBottomImg from '../../assets/ft-bottom-v1.webp';
import { COUPLE } from '../../config/weddingConfig';
import {
  FineHeartDivider,
  MaroonLotusEmblem,
} from '../Ornaments';

export default function FooterSection({ onReplayInvitation }) {
  return (
    <footer id="section-thankyou" className="kerala-reveal relative pt-2 pb-8 text-center">
      <img
        src={footerTopImg}
        alt="Golden vine floral arch with jasmine garlands"
        className="absolute top-0 left-0 w-full h-auto block select-none pointer-events-none"
      />

      <div className="relative z-10 px-6 mt-12">
        <MaroonLotusEmblem />

        <h2 className="font-script text-[52px] text-[#861D2A] leading-tight">Thank You</h2>

        <p className="font-serif-classic text-[16.5px] text-[#49352C] leading-[1.64] max-w-[312px] mx-auto mt-4 mb-5">
          Your presence and blessings will make our day complete. Thank you for being part of our
          story.
        </p>

        <FineHeartDivider />

        <p className="font-serif-classic italic text-[16px] text-[#6B5346] mt-3">With Love,</p>
        <h3 className="font-script text-[44px] text-[#861D2A] leading-tight mt-0.5">
          {COUPLE.bride} &amp; {COUPLE.groom}
        </h3>
      </div>

      {/* Closing Kerala Nalukettu Etching + Glowing 3D Brass Nilavilakku + Botanical Pink Lotus */}
      <div className="w-full mt-2">
        <img
          src={footerBottomImg}
          alt="Closing Kerala heritage architecture with brass Nilavilakku and lotus"
          className="w-full h-auto block select-none pointer-events-none"
        />
      </div>

      {/* Replay Invitation Pill Outline Button */}
      <div className="mt-5 mb-6 flex justify-center">
        <button
          type="button"
          onClick={onReplayInvitation}
          className="kerala-btn-secondary text-[15.5px] px-7 py-2.5"
        >
          <RotateCcw className="w-4 h-4 text-[#861D2A]" strokeWidth={1.6} />
          <span>Replay invitation</span>
        </button>
      </div>

      {/* Subtle Attribution Bar */}
      <div className="pt-3.5 border-t border-[#E9DDC9] mx-8">
        <p className="font-serif-classic uppercase text-[10.5px] tracking-[0.2em] text-[#6B5346] flex items-center justify-center gap-1.5">
          <span>CRAFTED WITH</span>
          <span className="text-[#861D2A] text-xs">♥</span>
          <span>
            FOR {COUPLE.bride.toUpperCase()} &amp; {COUPLE.groom.toUpperCase()}
          </span>
        </p>
      </div>
    </footer>
  );
}
