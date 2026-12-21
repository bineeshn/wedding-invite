import React from 'react';
import storyTopImg from '../../assets/os3-top-v1.webp';
import storyBottomImg from '../../assets/os3-bottom-v1.webp';
import { COUPLE } from '../../config/weddingConfig';
import {
  AntiqueGoldStarDivider,
  FineHeartDivider,
  MaroonLotusEmblem,
  RealCouplePortraitFrame,
} from '../Ornaments';

export default function StorySection() {
  return (
    <section id="section-story" className="kerala-reveal relative pt-2 pb-6 text-center">
      <img
        src={storyTopImg}
        alt="Golden vine floral arch"
        className="absolute top-0 left-0 w-full h-auto block select-none pointer-events-none"
      />

      <div className="relative z-10 px-6 mt-12">
        <MaroonLotusEmblem />
        <h2 className="font-script text-[44px] text-[#861D2A] font-normal tracking-[0.01em] leading-tight">
          Our Story
        </h2>

        {/* Bride Portrait & Name */}
        <div className="mt-7 grid grid-cols-12 items-center gap-2">
          <div className="col-span-7 flex justify-center">
            <RealCouplePortraitFrame person="sandra" />
          </div>
          <div className="col-span-5 flex flex-col items-center justify-center pr-2">
            <h3 className="font-serif-classic italic font-semibold text-[31px] text-[#861D2A]">
              {COUPLE.bride}
            </h3>
            <AntiqueGoldStarDivider width={74} />
          </div>
        </div>

        {/* Groom Portrait & Name */}
        <div className="mt-5 grid grid-cols-12 items-center gap-2">
          <div className="col-span-5 flex flex-col items-center justify-center pl-2">
            <h3 className="font-serif-classic italic font-semibold text-[31px] text-[#861D2A]">
              {COUPLE.groom}
            </h3>
            <AntiqueGoldStarDivider width={74} />
          </div>
          <div className="col-span-7 flex justify-center">
            <RealCouplePortraitFrame person="bineesh" />
          </div>
        </div>

        {/* Heart Flourish Divider & Gratitude Quote */}
        <div className="mt-10 mb-6">
          <FineHeartDivider />
          <p className="font-serif-classic italic text-[17.5px] text-[#49352C] leading-[1.64] max-w-[332px] mx-auto mt-3">
            With hearts filled with gratitude and love, we invite you to share in our joy as we
            begin our lifelong journey together.
          </p>
        </div>
      </div>

      {/* Sepia Kerala Heritage Divider with 3D Brass Nilavilakku, Uruli & Pink Lotus */}
      <div className="w-full mt-2">
        <img
          src={storyBottomImg}
          alt="Sepia Kerala heritage divider with brass Nilavilakku, Uruli, and lotus"
          className="w-full h-auto block select-none pointer-events-none"
        />
      </div>
    </section>
  );
}
