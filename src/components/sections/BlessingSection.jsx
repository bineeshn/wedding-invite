import React from 'react';
import blessIconImg from '../../assets/bless-icon-v2.webp';
import blessBottomImg from '../../assets/bless-bottom-v2.webp';

const GoldDotRule = () => (
  <div className="flex items-center justify-center w-28 my-5" aria-hidden="true">
    <span className="kerala-rule-left" />
    <span className="w-1.5 h-1.5 rounded-full bg-[#B58A43]/80 mx-2 shrink-0" />
    <span className="kerala-rule-right" />
  </div>
);

export default function BlessingSection() {
  return (
    <section
      id="section-blessing"
      className="kerala-reveal pt-14 px-6 flex flex-col items-center text-center"
    >
      <img
        src={blessIconImg}
        alt="Lord Ganesha blessing emblem"
        className="w-[62px] h-auto mx-auto select-none pointer-events-none"
      />

      <p className="font-sanskrit text-[16px] text-[#861D2A] font-medium mt-3 mb-5 tracking-wide">
        ॥ श्री गणेशाय नमः ॥
      </p>

      <div className="font-sanskrit text-[18.5px] sm:text-[19.5px] text-[#49352C] leading-[1.88] font-medium max-w-[370px]">
        <p>समञ्जन्तु विश्वे देवाः समापो हृदयानि नौ ।</p>
        <p>सं मातरिश्वा सं धाता समु देष्ट्री दधातु नौ ॥</p>
      </div>

      <GoldDotRule />

      <p className="font-serif-classic italic text-[15px] text-[#6B5346] leading-[1.7] max-w-[355px]">
        sam añjantu viśve devāḥ sam āpo hṛdayāni nau |
        <br />
        saṁ mātariśvā saṁ dhātā sam u deṣṭrī dadhātu nau ||
      </p>

      <GoldDotRule />

      <blockquote className="font-serif-classic italic text-[17.5px] text-[#49352C] leading-[1.64] max-w-[338px]">
        “May the divine powers unite our hearts; may the waters unite them. May the forces of life
        bring our hearts together.”
      </blockquote>

      <p className="font-serif-classic uppercase text-[11.5px] tracking-[0.24em] text-[#B58A43] font-semibold mt-5 mb-7">
        RIGVEDA 10.85.47
      </p>

      <div className="-mx-6 w-[calc(100%+3rem)]">
        <img
          src={blessBottomImg}
          alt="Botanical lotus pond border"
          className="w-full h-auto block select-none pointer-events-none"
        />
      </div>
    </section>
  );
}
