import React, { useCallback, useEffect, useState } from 'react';
import { CalendarDays, CalendarPlus } from 'lucide-react';
import wdTopImg from '../../assets/wd-top-phone-v1.webp';
import {
  APPLE_CALENDAR_ICS,
  GOOGLE_CALENDAR_URL,
  WEDDING_DATE_DISPLAY,
  WEDDING_DATE_ISO,
} from '../../config/weddingConfig';
import { CornerBrackets, FleuronDivider, MaroonLotusEmblem } from '../Ornaments';

function computeRemainingTime(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSection() {
  const [countdown, setCountdown] = useState(() =>
    computeRemainingTime(new Date(WEDDING_DATE_ISO).getTime())
  );

  useEffect(() => {
    const targetMs = new Date(WEDDING_DATE_ISO).getTime();
    const timer = setInterval(() => {
      setCountdown(computeRemainingTime(targetMs));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDownloadAppleCalendar = useCallback(() => {
    const blob = new Blob([APPLE_CALENDAR_ICS], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sandra-bineesh-wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, []);

  const timeTiles = [
    { value: countdown.days, label: 'Days' },
    { value: countdown.hours, label: 'Hours' },
    { value: countdown.minutes, label: 'Minutes' },
    { value: countdown.seconds, label: 'Seconds' },
  ];

  return (
    <section id="section-countdown" className="kerala-reveal relative scroll-mt-4 pt-6 pb-8 text-center">
      <img
        src={wdTopImg}
        alt="Wedding section decorative top border"
        className="absolute top-0 left-0 w-full h-auto block select-none pointer-events-none"
      />
      <div className="relative z-10 px-6 mt-12">
        <MaroonLotusEmblem />
        <h2 className="flex flex-col items-center leading-none">
          <span className="font-serif-classic italic text-[19px] text-[#B58A43] tracking-[0.06em]">
            The
          </span>
          <span className="font-script text-[50px] text-[#861D2A] leading-[1.04] mt-0.5">
            Wedding
          </span>
        </h2>

        {/* Date Fact Card */}
        <div className="max-w-[334px] mx-auto text-left mt-3">
          <div className="kerala-card flex items-center gap-3.5 px-5 py-3.5">
            <CalendarDays className="w-5 h-5 text-[#861D2A] shrink-0" strokeWidth={1.7} />
            <span className="w-[1px] h-7 bg-[#D6B77A] shrink-0" aria-hidden="true" />
            <p className="font-serif-classic text-[18px] text-[#49352C] leading-snug">
              <strong className="font-semibold text-[#861D2A]">{WEDDING_DATE_DISPLAY.weekday} </strong>
              <span>{WEDDING_DATE_DISPLAY.date}</span>
            </p>
          </div>
        </div>

        <FleuronDivider className="w-[62%] max-w-[215px] my-5" />

        {/* Countdown Card with Traditional Corner Brackets */}
        <div
          role="timer"
          aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes and ${countdown.seconds} seconds to the wedding`}
          className="kerala-card max-w-[360px] mx-auto px-4 py-5"
        >
          <CornerBrackets />

          <p className="font-serif-classic uppercase text-[11.5px] tracking-[0.22em] text-[#B58A43] font-semibold mb-3.5">
            Countdown to the Wedding
          </p>
          <div className="grid grid-cols-4 gap-2">
            {timeTiles.map((item) => (
              <div key={item.label} className="kerala-card-inner py-2.5 px-1">
                <span className="block font-display font-semibold tabular-nums text-[25px] text-[#861D2A] leading-none">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="block font-serif-classic uppercase text-[10px] tracking-[0.14em] text-[#49352C] mt-1.5 font-medium">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Action Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 max-w-[360px] mx-auto">
          <a
            href={GOOGLE_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="kerala-btn-primary text-[14.5px] px-5 py-2.5 min-h-[42px] min-w-[224px]"
          >
            <CalendarPlus className="w-4 h-4 shrink-0 text-[#F5EBDD]" strokeWidth={1.6} />
            <span>Add to Google Calendar</span>
          </a>

          <button
            type="button"
            onClick={handleDownloadAppleCalendar}
            className="kerala-btn-secondary text-[14.5px] px-5 py-2.5 min-h-[42px] min-w-[224px]"
          >
            <CalendarPlus className="w-4 h-4 text-[#861D2A] shrink-0" strokeWidth={1.6} />
            <span>Add to Apple Calendar</span>
          </button>
        </div>
      </div>
    </section>
  );
}
