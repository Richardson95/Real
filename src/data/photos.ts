// All of our beautiful pictures, served from /public/photos
export const photos: string[] = Array.from(
  { length: 18 },
  (_, i) => `${import.meta.env.BASE_URL}photos/p${i + 1}.jpg`,
)

// little captions that rotate across the polaroids
export const captions: string[] = [
  'us 💕',
  'forever',
  'my world',
  'Tinuade 🌸',
  'sweet Emma',
  'my loves',
  'always',
  'home 🏡',
  'soulmate',
  'pure joy',
  'my heart',
  'team us',
  'date day',
  'cuddles',
  'sunshine ☀️',
  'my queen 👑',
  'little angel',
  'and many more…',
]
