import React from 'react';
import { Navigation } from 'lucide-react';
import eventsBottomImg from '../../assets/ve-bottom-phone-v1.webp';
import { WEDDING_EVENTS } from '../../config/weddingConfig';
import { CornerBrackets, FleuronDivider } from '../Ornaments';

export default function EventsSection() {
  return (
    <section id="section-events" className="kerala-reveal scroll-mt-4 pt-6 pb-2 text-center">
      <div className="px-6">
        <h2 className="font-serif-classic text-[38px] text-[#861D2A] font-medium tracking-[0.03em] leading-none">
          Events
        </h2>

        <FleuronDivider className="w-[66%] max-w-[230px] my-4" />

        <ul className="max-w-[360px] mx-auto space-y-4">
          {WEDDING_EVENTS.map((event) => (
            <li key={event.name} className="kerala-card px-5 py-5">
              <CornerBrackets />

              <h3 className="font-serif-classic font-semibold text-[23px] text-[#861D2A] leading-snug tracking-[0.01em]">
                {event.name}
              </h3>
              <p className="font-serif-classic text-[15.5px] text-[#B58A43] font-semibold mt-1 tracking-[0.02em]">
                {event.when}
              </p>
              <p className="font-serif-classic text-[16px] text-[#49352C] mt-1">{event.where}</p>
              <div className="mt-3.5">
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kerala-btn-secondary text-[14px] px-4 py-1.5"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#861D2A]" strokeWidth={1.7} />
                  <span>Get Directions</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Subtle Sepia Kerala Backwaters & Palms Border */}
      <div className="w-full mt-7 opacity-85">
        <img
          src={eventsBottomImg}
          alt="Kerala backwaters and coconut palms silhouette"
          className="w-full h-auto block select-none pointer-events-none"
        />
      </div>
    </section>
  );
}
