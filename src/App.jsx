import React, { useState, useRef } from 'react';
import { Volume2, ArrowRight, ArrowLeft } from 'lucide-react';

// --- Constants & Data ---

const PHONICS_DATA = [
  { letter: 'A', word: 'Apple', emoji: '🍎', phoneme: 'ah' },
  { letter: 'B', word: 'Bus', emoji: '🚌', phoneme: 'buh' },
  { letter: 'C', word: 'Cat', emoji: '🐱', phoneme: 'kuh' },
  { letter: 'D', word: 'Dog', emoji: '🐶', phoneme: 'duh' },
  { letter: 'E', word: 'Egg', emoji: '🥚', phoneme: 'eh' },
  { letter: 'F', word: 'Fish', emoji: '🐟', phoneme: 'fuh' },
  { letter: 'G', word: 'Grapes', emoji: '🍇', phoneme: 'guh' },
  { letter: 'H', word: 'Hat', emoji: '👒', phoneme: 'huh' },
  { letter: 'I', word: 'Igloo', emoji: '🛖', phoneme: 'ih' },
  { letter: 'J', word: 'Jam', emoji: '🍯', phoneme: 'juh' },
  { letter: 'K', word: 'Kite', emoji: '🪁', phoneme: 'kuh' },
  { letter: 'L', word: 'Lion', emoji: '🦁', phoneme: 'luh' },
  { letter: 'M', word: 'Mouse', emoji: '🐭', phoneme: 'mmm' },
  { letter: 'N', word: 'Nose', emoji: '👃', phoneme: 'nuh' },
  { letter: 'O', word: 'Owl', emoji: '🦉', phoneme: 'oh' },
  { letter: 'P', word: 'Penguin', emoji: '🐧', phoneme: 'puh' },
  { letter: 'Q', word: 'Queen', emoji: '👑', phoneme: 'kwuh' },
  { letter: 'R', word: 'Robot', emoji: '🤖', phoneme: 'ruh' },
  { letter: 'S', word: 'Sun', emoji: '☀️', phoneme: 'suh' },
  { letter: 'T', word: 'Tiger', emoji: '🐯', phoneme: 'tuh' },
  { letter: 'U', word: 'Umbrella', emoji: '☂️', phoneme: 'uh' },
  { letter: 'V', word: 'Van', emoji: '🚐', phoneme: 'vuh' },
  { letter: 'W', word: 'Whale', emoji: '🐳', phoneme: 'wuh' },
  { letter: 'X', word: 'Xylophone', emoji: '🎹', phoneme: 'ks' },
  { letter: 'Y', word: 'Yo-yo', emoji: '🪀', phoneme: 'yuh' },
  { letter: 'Z', word: 'Zebra', emoji: '🦓', phoneme: 'zuh' },
];

// --- Helper Functions ---


export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = PHONICS_DATA[currentIndex];

  const handleNext = (e) => {
    e.stopPropagation();
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % PHONICS_DATA.length);
    }, 300);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + PHONICS_DATA.length) % PHONICS_DATA.length);
    }, 300);
  };

  const playAudio = (e, type) => {
    e.stopPropagation();

    const playFallback = (text) => {
      console.log('Using SpeechSynthesis fallback for:', text);
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-GB';
      window.speechSynthesis.speak(utter);
    };
    
    // Fallback text just in case file is missing
    const textToSay = type === 'phoneme'
      ? `The letter ${currentCard.letter} makes the sound ${currentCard.phoneme}.`
      : `${currentCard.word}.`;

    // Try to play the pre-generated file
    const fileName = `/audio/${currentCard.letter}-${type}.mp3`;
    const audio = new Audio(fileName);
    
    audio.play().catch(err => {
        console.warn(`Audio file missing (${fileName}), using fallback. Did you run 'node generateAudio.js'?`);
        playFallback(textToSay);
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md mb-8">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-4">
          🇬🇧 British Phonics
        </h1>
        <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden shadow-inner">
          <div 
            className="bg-toddler-green h-4 transition-all duration-500 ease-out"
            style={{ width: `${((currentIndex + 1) / PHONICS_DATA.length) * 100}%` }}
          />
        </div>
        <p className="text-center text-slate-500 mt-2 font-bold">
          {currentIndex + 1} / {PHONICS_DATA.length}
        </p>
      </div>

      <div 
        className="group perspective-1000 w-96 h-[34rem] cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div 
          className={`relative w-full h-full transition-all duration-700 transform-style-3d shadow-2xl rounded-3xl ${isFlipped ? 'rotate-y-180' : ''}`}
        >
          {/* FRONT */}
          <div className="absolute inset-0 w-full h-full bg-white rounded-3xl backface-hidden flex flex-col items-center justify-between p-8 border-4 border-toddler-blue">
            <div className="flex-1 flex items-center justify-center">
              <span className="text-9xl font-black text-toddler-blue drop-shadow-md">
                {currentCard.letter}
              </span>
            </div>
            <button
              onClick={(e) => playAudio(e, 'phoneme')}
              className="flex items-center gap-2 bg-toddler-yellow hover:bg-yellow-400 text-slate-900 font-bold py-3 px-6 rounded-full shadow-lg transform active:scale-95 transition-all"
            >
              <Volume2 size={28} />
              <span>Listen Sound</span>
            </button>
            <p className="text-sm text-gray-400 mt-2">Tap card to flip</p>
          </div>

          {/* BACK */}
          <div className="absolute inset-0 w-full h-full bg-toddler-pink rounded-3xl backface-hidden rotate-y-180 flex flex-col items-center justify-between p-8 border-4 border-white">
            <div className="flex-1 flex flex-col items-center justify-center gap-4">
              <span className="text-9xl drop-shadow-lg animate-bounce-slow">
                {currentCard.emoji}
              </span>
              <span className="text-4xl font-bold text-white tracking-wide">
                {currentCard.word}
              </span>
            </div>
            <button
              onClick={(e) => playAudio(e, 'word')}
              className="flex items-center gap-2 bg-white hover:bg-gray-100 text-toddler-pink font-bold py-3 px-6 rounded-full shadow-lg transform active:scale-95 transition-all"
            >
              <Volume2 size={28} />
              <span>Say Word</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-8 mt-10">
        <button 
          onClick={handlePrev}
          className="p-4 bg-white rounded-full shadow-lg text-toddler-blue hover:bg-toddler-blue hover:text-white transition-colors"
        >
          <ArrowLeft size={32} strokeWidth={3} />
        </button>
        <button 
          onClick={handleNext}
          className="p-4 bg-white rounded-full shadow-lg text-toddler-blue hover:bg-toddler-blue hover:text-white transition-colors"
        >
          <ArrowRight size={32} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}
