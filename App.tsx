
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WebApp from '@twa-dev/sdk';
import Background from '@/components/Background';
import PhotoCard from '@/components/PhotoCard';
import TimeTogether from '@/components/TimeTogether';
import LoveReasonsJar from '@/components/LoveReasonsJar';
import LoveFlower from '@/components/LoveFlower';
import StarMap from '@/components/StarMap';
import MemoryMap from '@/components/MemoryMap';
import { SAMPLE_PHOTOS } from './constants';

const App: React.FC = () => {
  const [[page, direction], setPage] = useState([0, 0]);
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMusicHint, setShowMusicHint] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Инициализация Telegram WebApp
    WebApp.ready();
    WebApp.expand();
    WebApp.enableClosingConfirmation();
    
    // Установка цвета хедера в стиле приложения
    WebApp.setHeaderColor('#fff1f2');
  }, []);

  const photoIndex = (page % SAMPLE_PHOTOS.length + SAMPLE_PHOTOS.length) % SAMPLE_PHOTOS.length;

  useEffect(() => {
    const preloadIndices = [
      (photoIndex + 1) % SAMPLE_PHOTOS.length,
      (photoIndex - 1 + SAMPLE_PHOTOS.length) % SAMPLE_PHOTOS.length
    ];
    preloadIndices.forEach(index => {
      const img = new Image();
      img.src = SAMPLE_PHOTOS[index].url;
    });
  }, [photoIndex]);

  const paginate = useCallback((newDirection: number) => {
    setPage([page + newDirection, newDirection]);
    // Вибрация при перелистывании для TMA
    WebApp.HapticFeedback.impactOccurred('light');
  }, [page]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Music blocked:", err));
        setShowMusicHint(false);
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    setMounted(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
      if (e.code === 'Space') { e.preventDefault(); toggleMusic(); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [paginate, isPlaying]);

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen flex flex-col items-center py-12 md:py-20 px-4 md:px-8 select-none overflow-y-auto overflow-x-hidden">
      <Background />
      
      <audio 
        ref={audioRef}
        src="https://muzpar.я.ws/media/music/94/94217_ab54a09de3b85d1f4c518ae080f882df.mp3?Ap$Ent%20-%20%D0%9C%D0%BE%D0%B6%D0%BD%D0%BE%20%D0%AF%20%D0%A1%20%D0%A2%D0%BE%D0%B1%D0%BE%D0%B9.mp3" 
        loop 
      />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10 z-10"
      >
        <h1 className="font-romantic text-6xl md:text-8xl text-rose-600 mb-2 drop-shadow-sm">
          Forever Valentine
        </h1>
        <div className="bg-white/40 px-8 py-2.5 rounded-full backdrop-blur-md inline-block shadow-sm border border-rose-100/30 max-w-[90vw]">
          <p className="font-sans-soft text-rose-500 tracking-[0.2em] md:tracking-[0.4em] uppercase text-[10px] md:text-[11px] font-bold">
            Яночка, ты — лучшее, что со мной случалось! Love is МЫ. Навеки
          </p>
        </div>
      </motion.div>

      <div className="relative w-full max-w-4xl h-[450px] md:h-[550px] flex items-center justify-center z-10 mb-10">
        <button
          onClick={(e) => { e.stopPropagation(); paginate(-1); }}
          className="absolute left-2 md:-left-20 z-30 p-4 rounded-full bg-white/80 hover:bg-rose-500 hover:text-white text-rose-300 shadow-md backdrop-blur-md transition-all active:scale-90 border border-rose-100/30"
          aria-label="Previous"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); paginate(1); }}
          className="absolute right-2 md:-right-20 z-30 p-4 rounded-full bg-white/80 hover:bg-rose-500 hover:text-white text-rose-300 shadow-md backdrop-blur-md transition-all active:scale-90 border border-rose-100/30"
          aria-label="Next"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
        </button>

        <div className="relative w-full h-full flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction}>
            <PhotoCard key={page} photo={SAMPLE_PHOTOS[photoIndex]} isActive={true} direction={direction} />
          </AnimatePresence>
        </div>
      </div>

      <TimeTogether />

      {/* Лента знаковых моментов (карточки) */}
      <MemoryMap />

      <LoveReasonsJar />

      <LoveFlower />

      <StarMap />

      <div className="mt-12 mb-20 text-center z-10 opacity-20">
        <svg className="mx-auto text-rose-400 animate-bounce" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </div>

      <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[60] flex flex-col items-end">
        <AnimatePresence>
          {showMusicHint && !isPlaying && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 20 }}
              className="mb-4 mr-2 bg-rose-500/90 text-white px-5 py-2.5 rounded-2xl rounded-br-none shadow-xl text-[11px] font-sans-soft font-bold tracking-widest uppercase flex items-center gap-3 backdrop-blur-sm"
            >
              <span>Включи нашу песню для вайбика</span>
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative">
          {!isPlaying && (
            <motion.div 
              animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="absolute inset-0 bg-rose-400 rounded-full -z-10"
            />
          )}
          <motion.button 
            onClick={(e) => { e.stopPropagation(); toggleMusic(); }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`p-5 rounded-full border transition-all duration-500 ${
              isPlaying ? 'bg-rose-500 text-white shadow-xl rotate-[360deg]' : 'bg-white/90 text-rose-400 shadow-lg border-rose-100 backdrop-blur-md'
            }`}
          >
            {isPlaying ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M9 18V5l12-2v13M6 15a3 3 0 100 6 3 3 0 000-6zm12-2a3 3 0 100 6 3 3 0 000-6z" /></svg>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default App;
