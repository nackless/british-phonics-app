// /Users/laserfocus/Downloads/Website/Toddler phonics app/british-phonics-app/generateAudio.js

import fs from 'fs';
import path from 'path';
import https from 'https';

// --- Configuration ---
const OUTPUT_DIR = 'public/audio';

// --- Data (Must match App.jsx) ---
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

// --- Helpers ---

const downloadAudio = (text, filename) => {
  console.log(`Generating: ${filename}...`);

  return new Promise((resolve, reject) => {
    // Use Google Translate TTS endpoint (Unofficial but widely used for personal projects)
    // tl=en-GB ensures British accent
    // client=tw-ob is a standard client ID for this endpoint
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en-GB&q=${encodeURIComponent(text)}`;

    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Status: ${res.statusCode}`));
        return;
      }

      const filePath = path.join(OUTPUT_DIR, filename);
      const fileStream = fs.createWriteStream(filePath);
      
      res.pipe(fileStream);
      
      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`✅ Saved ${filename}`);
        resolve();
      });
    }).on('error', (err) => {
      console.error(`❌ Failed ${filename}:`, err.message);
      reject(err);
    });
  });
};

// --- Main Execution ---

const main = async () => {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  for (const item of PHONICS_DATA) {
    // 1. Generate Phoneme Audio
    // For TTS, simple text works best. "A" might be read as "Ay", so we use the phoneme text directly.
    const phonemeText = item.phoneme; 
    const phonemeFile = `${item.letter}-phoneme.mp3`; // Note: .mp3 extension
    
    if (!fs.existsSync(path.join(OUTPUT_DIR, phonemeFile))) {
      await downloadAudio(phonemeText, phonemeFile);
      // Tiny delay to be polite to the server
      await new Promise(r => setTimeout(r, 1000)); 
    } else {
      console.log(`⏭️  Skipping ${phonemeFile} (already exists)`);
    }

    // 2. Generate Word Audio
    const wordText = item.word;
    const wordFile = `${item.letter}-word.mp3`; // Note: .mp3 extension
    
    if (!fs.existsSync(path.join(OUTPUT_DIR, wordFile))) {
      await downloadAudio(wordText, wordFile);
      await new Promise(r => setTimeout(r, 1000));
    } else {
      console.log(`⏭️  Skipping ${wordFile} (already exists)`);
    }
  }
  
  console.log("\n🎉 All audio files downloaded to public/audio/");
};

main();
