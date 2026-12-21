import React from 'react';
import { ChevronRight, Menu, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { QUICK_NAV_ITEMS } from '../../config/weddingConfig';
import { CornerBrackets } from '../Ornaments';

export default function FloatingControls({
  columnWidthStyle,
  isMusicPlaying,
  isMenuOpen,
  onToggleMusic,
  onToggleMenu,
  onCloseMenu,
  onNavigate,
  onReplayInvitation,
}) {
  return (
    <>
      <div
        style={columnWidthStyle}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4 flex justify-end"
      >
        <div className="flex items-center gap-2.5 pointer-events-auto">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? 'Mute piano music' : 'Play piano music'}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all active:scale-95 cursor-pointer ${
              isMusicPlaying
                ? 'bg-[#861D2A] text-[#FBF7EF] ring-2 ring-[#FBF7EF] ring-offset-2 ring-offset-[#B58A43] shadow-[0_4px_16px_rgba(134,29,42,0.32)]'
                : 'bg-[#FBF7EF]/95 hover:bg-[#F5EBDD] text-[#861D2A] border border-[#D6B77A] shadow-[0_4px_12px_rgba(73,53,44,0.12)]'
            }`}
          >
            {isMusicPlaying ? (
              <Volume2 className="w-5 h-5" strokeWidth={1.6} />
            ) : (
              <VolumeX className="w-5 h-5" strokeWidth={1.6} />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleMenu}
            aria-label="Open invitation navigation drawer"
            className="w-11 h-11 rounded-full bg-[#FBF7EF]/95 hover:bg-[#F5EBDD] text-[#861D2A] border border-[#D6B77A] flex items-center justify-center shadow-[0_4px_12px_rgba(73,53,44,0.12)] transition-all active:scale-95 cursor-pointer"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.6} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 flex justify-center bg-[#20130C]/35 backdrop-blur-[2px]"
          onClick={onCloseMenu}
        >
          <div style={columnWidthStyle} className="relative" onClick={(e) => e.stopPropagation()}>
            <div className="absolute top-[68px] right-4 w-64 bg-[#FBF7EF]/98 border border-[#D6B77A] rounded-2xl shadow-[0_18px_42px_rgba(45,25,10,0.22)] py-3.5 px-2.5">
              <CornerBrackets />
              <p className="px-3.5 py-1.5 font-serif-classic text-[11px] uppercase tracking-[0.22em] text-[#B58A43] font-semibold">
                Quick Navigation
              </p>
              {QUICK_NAV_ITEMS.map((nav) => (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => onNavigate(nav.id)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-serif-classic text-[17px] text-[#49352C] hover:bg-[#F5EBDD] hover:text-[#861D2A] transition-colors cursor-pointer"
                >
                  <span>{nav.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#B58A43] opacity-75" strokeWidth={1.6} />
                </button>
              ))}
              <div className="my-2 border-t border-[#E9DDC9]" />
              <button
                type="button"
                onClick={onReplayInvitation}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl font-serif-classic font-semibold text-[16.5px] text-[#861D2A] hover:bg-[#F5EBDD] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
                <span>Replay Intro</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
