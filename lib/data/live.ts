import type { Live } from '@/types';

/** ライブ情報。日付の新しい順に並べてください。終演後は status を 'past' に。 */
export const live: Live[] = [
  {
    id: 'exp-004',
    date: '2026-09-12',
    title: 'ZERO LAB. presents「実験004」',
    venue: 'LIVE HOUSE HOLIDAY NAGOYA',
    open: '17:30',
    start: '18:00',
    ticket: 'https://example.com/ticket',
    mapUrl: 'https://maps.google.com/?q=HOLIDAY+NAGOYA',
    status: 'upcoming',
  },
  {
    id: 'exp-003',
    date: '2026-08-02',
    title: '夏の対バン実験 vol.3',
    venue: 'CLUB UPSET',
    open: '16:00',
    start: '16:30',
    ticket: 'https://example.com/ticket',
    mapUrl: 'https://maps.google.com/?q=CLUB+UPSET+Nagoya',
    status: 'upcoming',
  },
  {
    id: 'exp-002',
    date: '2026-05-24',
    title: '「実験002」ワンマンライブ',
    venue: 'RAD HALL',
    mapUrl: 'https://maps.google.com/?q=RAD+HALL+Nagoya',
    photo: '/images/live/live-photo.svg',
    status: 'past',
  },
];
