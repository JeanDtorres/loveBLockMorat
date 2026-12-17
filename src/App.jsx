import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Flipbook } from './components/Flipbook';
import { AUDIO_CONFIG, BOOK_CONFIG, PAGES } from './data/pages';

export default function App() {
  return (
    <>
      <Flipbook pages={PAGES} bookConfig={BOOK_CONFIG} audioConfig={AUDIO_CONFIG} />
      <Analytics />
    </>
  );
}
