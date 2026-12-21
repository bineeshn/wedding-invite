import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FolderOpen } from 'lucide-react';
import openingDoorVideo from './assets/opening-v6.webm';
import desktopBgDoorwayImg from './assets/desk-bg-doorway-v1.webp';
import {
  DEFAULT_DESK_BG_ASPECT,
  DEFAULT_DESK_SLOT_FRACTION,
  SKIP_OPENING_ANIMATION,
} from './config/weddingConfig';
import { AcousticGrandPianoScore } from './utils/pianoScore';
import { DesktopDoorwayBackdropFallback } from './components/Ornaments';
import FallingJasmine from './FallingJasmine';
import IntroDoorOverlay from './components/sections/IntroDoorOverlay';
import FloatingControls from './components/sections/FloatingControls';
import HeroSection from './components/sections/HeroSection';
import BlessingSection from './components/sections/BlessingSection';
import StorySection from './components/sections/StorySection';
import CountdownSection from './components/sections/CountdownSection';
import EventsSection from './components/sections/EventsSection';
import FooterSection from './components/sections/FooterSection';

const OPENING_DOOR_VIDEO_CANDIDATES = [openingDoorVideo];
const DESKTOP_BG_IMAGE_CANDIDATES = [desktopBgDoorwayImg];

export default function App() {
  // Ceremonial Video Door Choreography States (opening-v6.webm - 4.999s)
  const [introStage, setIntroStage] = useState(SKIP_OPENING_ANIMATION ? 'hidden' : 'playing');
  const [videoNeedsTap, setVideoNeedsTap] = useState(false);
  const [inviteTextVisible, setInviteTextVisible] = useState(false);
  const [tapBtnVisible, setTapBtnVisible] = useState(false);
  const [ivoryVeilFade, setIvoryVeilFade] = useState(false);

  // Asset Resolution, Multi-Path Fallback & Optional Sandbox File Loader States
  const [videoCandidateIdx, setVideoCandidateIdx] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const [customVideoUrl, setCustomVideoUrl] = useState(null);

  const [deskBgCandidateIdx, setDeskBgCandidateIdx] = useState(0);
  const [deskBgFailed, setDeskBgFailed] = useState(false);
  const [customDeskBgUrl, setCustomDeskBgUrl] = useState(null);

  // Responsive Desktop Doorway Slot Width (matches gold rails of desk-bg-doorway-v1.webp)
  const [deskGeometry, setDeskGeometry] = useState({
    aspect: DEFAULT_DESK_BG_ASPECT,
    slotFraction: DEFAULT_DESK_SLOT_FRACTION,
  });
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  // Music, Video, Jasmine Shower & Quick Navigation Drawer Refs/States
  const [jasmineRunId, setJasmineRunId] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);
  const pianoRef = useRef(null);
  const timersRef = useRef([]);
  const textRevealedRef = useRef(false);
  const btnRevealedRef = useRef(false);

  const activeVideoSrc = customVideoUrl || OPENING_DOOR_VIDEO_CANDIDATES[videoCandidateIdx];
  const activeDeskBgSrc = customDeskBgUrl || DESKTOP_BG_IMAGE_CANDIDATES[deskBgCandidateIdx];

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Measure the exact transparent doorway slot between the two gold vertical rails
  const handleDeskBgLoad = useCallback((e) => {
    const img = e.currentTarget;
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    try {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const row = ctx.getImageData(0, Math.floor(h * 0.5), w, 1).data;
      const centerX = Math.floor(w / 2);

      let leftEdge = Math.floor(w * 0.33);
      for (let x = centerX; x > Math.floor(w * 0.15); x--) {
        const i = x * 4;
        if (row[i] > 110 && row[i + 1] > 80) {
          leftEdge = x;
          break;
        }
      }
      let rightEdge = Math.floor(w * 0.67);
      for (let x = centerX; x < Math.floor(w * 0.85); x++) {
        const i = x * 4;
        if (row[i] > 110 && row[i + 1] > 80) {
          rightEdge = x;
          break;
        }
      }
      const frac = (rightEdge - leftEdge) / w;
      if (frac > 0.2 && frac < 0.55) {
        setDeskGeometry({ aspect: w / h, slotFraction: frac });
      }
    } catch (err) {
      // Canvas pixel read ignored if tainted; uses measured default geometry
    }
  }, []);

  const handleDeskBgError = useCallback(() => {
    if (!customDeskBgUrl && deskBgCandidateIdx < DESKTOP_BG_IMAGE_CANDIDATES.length - 1) {
      setDeskBgCandidateIdx((i) => i + 1);
    } else {
      setDeskBgFailed(true);
    }
  }, [customDeskBgUrl, deskBgCandidateIdx]);

  // Compute exact column width matching the `object-cover` rendered doorway slot on large screens
  const isLargeScreen = viewport.w >= 768;
  const renderedBackdropWidth = Math.max(viewport.w, viewport.h * deskGeometry.aspect);
  const computedSlotWidth = Math.round(renderedBackdropWidth * deskGeometry.slotFraction);
  const useDesktopDoorwayFrame = isLargeScreen && computedSlotWidth <= viewport.w - 48;
  const columnWidthStyle = useDesktopDoorwayFrame
    ? { width: `${computedSlotWidth}px`, maxWidth: '100vw' }
    : { width: '100%', maxWidth: isLargeScreen ? '520px' : '100vw' };

  // Preload Acoustic Grand Piano samples
  useEffect(() => {
    const piano = new AcousticGrandPianoScore();
    pianoRef.current = piano;
    piano.preloadSamples();
    return () => piano.stop();
  }, []);

  const clearIntroTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  const triggerTextReveal = useCallback(() => {
    if (textRevealedRef.current) return;
    textRevealedRef.current = true;
    setInviteTextVisible(true);
  }, []);

  const triggerButtonReveal = useCallback(() => {
    if (btnRevealedRef.current) return;
    btnRevealedRef.current = true;
    setTapBtnVisible(true);
    setIntroStage('ready');
  }, []);

  useEffect(() => {
    if (!videoFailed || introStage === 'hidden') return;
    setInviteTextVisible(false);
    setTapBtnVisible(false);
  }, [videoFailed, introStage]);

  const attemptVideoPlayback = useCallback((resetToStart = false) => {
    const vid = videoRef.current;
    if (!vid) return;

    vid.defaultMuted = true;
    vid.muted = true;
    vid.playsInline = true;

    if (resetToStart && vid.readyState >= 1) {
      try {
        vid.currentTime = 0;
      } catch (err) {
        // Ignore seek error if stream hasn't buffered range yet
      }
    }

    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setVideoNeedsTap(false))
        .catch(() => {
          if (vid.readyState >= 1) setVideoNeedsTap(true);
        });
    }
  }, []);

  const startDoorCeremony = useCallback(
    (isReplay = false) => {
      clearIntroTimers();
      textRevealedRef.current = false;
      btnRevealedRef.current = false;
      setIntroStage('playing');
      setVideoNeedsTap(false);
      setInviteTextVisible(false);
      setTapBtnVisible(false);
      setIvoryVeilFade(false);

      if (videoFailed) return;

      setTimeout(() => {
        attemptVideoPlayback(isReplay);
      }, 30);
    },
    [clearIntroTimers, videoFailed, attemptVideoPlayback]
  );

  useEffect(() => {
    if (SKIP_OPENING_ANIMATION) return undefined;
    startDoorCeremony(false);
    return () => clearIntroTimers();
  }, [startDoorCeremony, clearIntroTimers]);

  // Trigger gentle Kerala lily shower when invitation is shown
  useEffect(() => {
    if (introStage === 'hidden') {
      setJasmineRunId((n) => n + 1);
    }
  }, [introStage]);

  // Gentle scroll-reveal observer across all sections (respects reduced motion)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.kerala-reveal'));
    if (!els.length) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [introStage]);

  const handleVideoTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || vid.paused) return;
    if (vid.currentTime >= 2.65 && !textRevealedRef.current) triggerTextReveal();
    if (vid.currentTime >= 3.2 && !btnRevealedRef.current) triggerButtonReveal();
  };

  const handleVideoEnded = () => {
    triggerTextReveal();
    triggerButtonReveal();
  };

  const handleVideoError = () => {
    if (!customVideoUrl && videoCandidateIdx < OPENING_DOOR_VIDEO_CANDIDATES.length - 1) {
      setVideoCandidateIdx((idx) => idx + 1);
    } else {
      setVideoFailed(true);
    }
  };

  const handleManualVideoStart = () => {
    if (!videoNeedsTap) return;
    setVideoNeedsTap(false);
    attemptVideoPlayback(false);
  };

  const applyPickedFiles = useCallback((fileList) => {
    if (!fileList) return;
    Array.from(fileList).forEach((file) => {
      const lower = file.name.toLowerCase();
      if (file.type.startsWith('video/') || lower.endsWith('.webm') || lower.endsWith('.mp4')) {
        setCustomVideoUrl(URL.createObjectURL(file));
        setVideoFailed(false);
        textRevealedRef.current = false;
        btnRevealedRef.current = false;
        setInviteTextVisible(false);
        setTapBtnVisible(false);
        setIntroStage('playing');
      } else if (
        file.type.startsWith('image/') ||
        lower.endsWith('.webp') ||
        lower.endsWith('.png') ||
        lower.endsWith('.jpg')
      ) {
        setCustomDeskBgUrl(URL.createObjectURL(file));
        setDeskBgFailed(false);
      }
    });
  }, []);

  const handleEnterInvitation = () => {
    clearIntroTimers();
    if (pianoRef.current && !pianoRef.current.isPlaying) {
      pianoRef.current.start();
      setIsMusicPlaying(true);
    }
    setIvoryVeilFade(true);
    setIntroStage('fading');

    setTimeout(() => {
      setIntroStage('hidden');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 850);
  };

  const handleToggleMusic = () => {
    if (!pianoRef.current) return;
    setIsMusicPlaying(pianoRef.current.toggle());
  };

  const handleReplayInvitation = () => {
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    startDoorCeremony(true);
  };

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        applyPickedFiles(e.dataTransfer.files);
      }}
      className="relative min-h-screen w-full flex justify-center selection:bg-[#861D2A]/15 selection:text-[#861D2A]"
      style={{
        background: 'radial-gradient(circle at 50% 25%, #2E1D13 0%, #20130C 65%, #160D08 100%)',
      }}
    >
      {/* Fixed Full-Screen Desktop Doorway Backdrop */}
      {isLargeScreen && (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
          {!deskBgFailed ? (
            <img
              src={activeDeskBgSrc}
              alt=""
              onLoad={handleDeskBgLoad}
              onError={handleDeskBgError}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <DesktopDoorwayBackdropFallback />
          )}
        </div>
      )}

      {/* Optional Local File Loader for Isolated Sandbox Previews */}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/webm,video/mp4,image/webp,image/png,image/jpeg"
        multiple
        onChange={(e) => applyPickedFiles(e.target.files)}
        className="hidden"
      />

      {(videoFailed || deskBgFailed) && (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Select opening-v6.webm & desk-bg-doorway-v1.webp from your computer to preview exact local files"
          className="fixed bottom-3 left-3 z-[80] inline-flex items-center gap-1.5 bg-[#2B1A10]/80 hover:bg-[#2B1A10] text-[#F5E6CC] border border-[#C89B42]/45 backdrop-blur-sm px-3 py-1.5 rounded-full font-serif-classic text-[12px] shadow-md transition-all cursor-pointer"
        >
          <FolderOpen className="w-3.5 h-3.5 text-[#E7BE67]" strokeWidth={1.7} />
          <span>Load opening-v6.webm / bg</span>
        </button>
      )}

      {/* Centered Responsive Invitation Column */}
      <div
        style={columnWidthStyle}
        className="relative z-10 min-h-[100dvh] ivory-paper-surface kerala-kasavu-frame text-[#49352C] shadow-[0_0_55px_rgba(20,10,4,0.52)] overflow-x-hidden"
      >
        {introStage !== 'hidden' && (
          <IntroDoorOverlay
            columnWidthStyle={columnWidthStyle}
            videoRef={videoRef}
            activeVideoSrc={activeVideoSrc}
            videoFailed={videoFailed}
            videoNeedsTap={videoNeedsTap}
            inviteTextVisible={inviteTextVisible}
            tapBtnVisible={tapBtnVisible}
            ivoryVeilFade={ivoryVeilFade}
            onManualVideoStart={handleManualVideoStart}
            onAttemptPlayback={attemptVideoPlayback}
            onVideoPlay={() => setVideoNeedsTap(false)}
            onVideoTimeUpdate={handleVideoTimeUpdate}
            onVideoEnded={handleVideoEnded}
            onVideoError={handleVideoError}
            onEnterInvitation={handleEnterInvitation}
          />
        )}

        {introStage === 'hidden' && (
          <FallingJasmine runId={jasmineRunId} columnStyle={columnWidthStyle} />
        )}

        <FloatingControls
          columnWidthStyle={columnWidthStyle}
          isMusicPlaying={isMusicPlaying}
          isMenuOpen={isMenuOpen}
          onToggleMusic={handleToggleMusic}
          onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
          onCloseMenu={() => setIsMenuOpen(false)}
          onNavigate={scrollToSection}
          onReplayInvitation={handleReplayInvitation}
        />

        <HeroSection onScrollNext={() => scrollToSection('section-blessing')} />
        <BlessingSection />
        <StorySection />
        <CountdownSection />
        <EventsSection />
        <FooterSection onReplayInvitation={handleReplayInvitation} />
      </div>
    </div>
  );
}
