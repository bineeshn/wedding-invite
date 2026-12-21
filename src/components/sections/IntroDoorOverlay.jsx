import React from 'react';
import { ChevronRight, Pointer } from 'lucide-react';
import openingFirstFrameImg from '../../assets/opening-first-frame.webp';
import { COUPLE } from '../../config/weddingConfig';

export default function IntroDoorOverlay({
  columnWidthStyle,
  videoRef,
  activeVideoSrc,
  videoFailed,
  videoNeedsTap,
  inviteTextVisible,
  tapBtnVisible,
  ivoryVeilFade,
  onManualVideoStart,
  onAttemptPlayback,
  onVideoPlay,
  onVideoTimeUpdate,
  onVideoEnded,
  onVideoError,
  onEnterInvitation,
}) {
  return (
    <div
      onClick={videoNeedsTap ? onManualVideoStart : undefined}
      style={columnWidthStyle}
      className="fixed top-0 left-1/2 -translate-x-1/2 h-[100dvh] z-[70] overflow-hidden select-none bg-[#322116]"
      aria-label="Traditional Wooden Door Opening Ceremony"
    >
      {!videoFailed ? (
        <video
          key={activeVideoSrc}
          ref={videoRef}
          src={activeVideoSrc}
          poster={openingFirstFrameImg}
          autoPlay
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={() => onAttemptPlayback(false)}
          onPlay={onVideoPlay}
          onTimeUpdate={onVideoTimeUpdate}
          onEnded={onVideoEnded}
          onError={onVideoError}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <img
          src={openingFirstFrameImg}
          alt="Traditional carved Kerala wooden doors"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
      )}

      {/* Fallback Tap Prompt ONLY if browser strictly blocks muted autoplay */}
      {videoNeedsTap && !videoFailed && (
        <div className="absolute inset-0 z-[25] flex items-center justify-center bg-black/20">
          <button
            type="button"
            onClick={onManualVideoStart}
            className="flex items-center gap-2.5 bg-[#8C1D24]/95 text-[#FAF6F0] px-6 py-2.5 rounded-full font-serif-classic text-[16px] tracking-wide border border-[#D4AF37]/60 shadow-[0_8px_24px_rgba(0,0,0,0.45)] cursor-pointer"
          >
            <Pointer className="w-4 h-4 text-[#F5DCAB]" strokeWidth={1.6} />
            <span>Tap to Begin</span>
          </button>
        </div>
      )}

      {/* Top-Right "SKIP ›" Pill Button (z-30, clickable from 0.0s) */}
      <div className="absolute top-4 right-4 z-30">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEnterInvitation();
          }}
          className="inline-flex items-center gap-1 bg-[#FBF7EF] hover:bg-[#F5EBDD] active:scale-95 text-[#49352C] font-serif-classic font-semibold text-[11.5px] tracking-[0.18em] uppercase px-4 py-1.5 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.22)] border border-[#D6B77A] transition-all cursor-pointer"
        >
          <span>SKIP</span>
          <ChevronRight className="w-3.5 h-3.5 -mr-0.5 text-[#861D2A]" strokeWidth={2} />
        </button>
      </div>

      {/* Archway Invitation Typography (z-20) */}
      <div
        className="absolute z-20 flex flex-col items-center text-center pointer-events-none"
        style={{
          top: '35%',
          left: '17%',
          right: '17%',
          opacity: inviteTextVisible ? 1 : 0,
          filter: inviteTextVisible ? 'blur(0px)' : 'blur(6px)',
          transform: inviteTextVisible ? 'translateY(0px)' : 'translateY(8px)',
          transition: 'opacity 1.1s ease-out, filter 1.1s ease-out, transform 1.1s ease-out',
        }}
      >
        <p className="font-serif-classic text-[clamp(12px,1.65dvh,16px)] tracking-[0.04em] text-[#49352C] leading-snug">
          You are cordially invited
        </p>
        <p className="font-serif-classic text-[clamp(12px,1.65dvh,16px)] tracking-[0.04em] text-[#49352C] leading-snug">
          to the
        </p>

        <h2 className="font-script text-[clamp(24px,3.4dvh,36px)] text-[#861D2A] leading-[1.15] whitespace-nowrap mt-0.5">
          Wedding Celebration
        </h2>

        <div className="flex items-center justify-center gap-2.5 w-[78%] max-w-[230px] my-1.5">
          <span className="kerala-rule-left" aria-hidden="true" />
          <span className="font-serif-classic text-[clamp(12px,1.6dvh,15px)] text-[#49352C] leading-none">
            of
          </span>
          <span className="kerala-rule-right" aria-hidden="true" />
        </div>

        <h1 className="font-script text-[clamp(38px,5dvh,54px)] text-[#861D2A] leading-[1.02] drop-shadow-[0_1px_1px_rgba(251,247,239,0.85)]">
          {COUPLE.bride}
        </h1>
        <span className="font-script text-[clamp(20px,2.6dvh,26px)] text-[#B58A43] leading-none my-0.5">
          &amp;
        </span>
        <h1 className="font-script text-[clamp(38px,5dvh,54px)] text-[#861D2A] leading-[1.02] drop-shadow-[0_1px_1px_rgba(251,247,239,0.85)]">
          {COUPLE.groom}
        </h1>

        <div className="flex items-center justify-center gap-2.5 w-[72%] max-w-[210px] mt-2.5">
          <span className="kerala-rule-left" aria-hidden="true" />
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-[#B58A43] shrink-0">
            <g fill="currentColor">
              <ellipse cx="12" cy="5.5" rx="1.6" ry="3.2" />
              <ellipse cx="12" cy="18.5" rx="1.6" ry="3.2" />
              <ellipse cx="5.5" cy="12" rx="3.2" ry="1.6" />
              <ellipse cx="18.5" cy="12" rx="3.2" ry="1.6" />
              <ellipse cx="7.4" cy="7.4" rx="1.6" ry="3.2" transform="rotate(-45 7.4 7.4)" />
              <ellipse cx="16.6" cy="16.6" rx="1.6" ry="3.2" transform="rotate(-45 16.6 16.6)" />
              <ellipse cx="16.6" cy="7.4" rx="1.6" ry="3.2" transform="rotate(45 16.6 7.4)" />
              <ellipse cx="7.4" cy="16.6" rx="1.6" ry="3.2" transform="rotate(45 7.4 16.6)" />
            </g>
            <circle cx="12" cy="12" r="2.2" fill="#FBF7EF" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="kerala-rule-right" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom-Center "Tap to Open" Pill Button (z-30) */}
      <div
        className="absolute left-1/2 z-30 transition-all duration-700 ease-out"
        style={{
          bottom: '6.5%',
          opacity: tapBtnVisible ? 1 : 0,
          transform: tapBtnVisible
            ? 'translateX(-50%) translateY(0px) scale(1)'
            : 'translateX(-50%) translateY(12px) scale(0.96)',
          pointerEvents: tapBtnVisible ? 'auto' : 'none',
        }}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEnterInvitation();
          }}
          className="kerala-btn-primary px-7 py-2.5 whitespace-nowrap"
        >
          <span className="relative flex items-center justify-center w-5 h-5">
            <span className="absolute inset-0 rounded-full border border-[#D6B77A]/80 tap-pulse-ring" />
            <Pointer className="w-4 h-4 text-[#F5EBDD]" strokeWidth={1.6} />
          </span>
          <span className="font-serif-classic font-semibold text-[16.5px] tracking-[0.04em]">
            Tap to Open
          </span>
        </button>
      </div>

      {/* Warm Ivory Cross-Fade Transition Veil (850ms) */}
      <div
        className="absolute inset-0 z-40 bg-[#FBF7EF] pointer-events-none transition-opacity duration-[850ms] ease-in-out"
        style={{ opacity: ivoryVeilFade ? 1 : 0 }}
      />
    </div>
  );
}
