// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
//  Items marked  // PLACEHOLDER  should be replaced with real info.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Mahnoor Anas',
  first: 'Mahnoor',
  last: 'Anas',
  role: 'AI Video Editor',
  expertise: 'Higgsfield · Seedance · Kling',
  years: 5,
  email: 'hello@mahnooranas.com', // PLACEHOLDER
  location: 'Remote — worldwide', // PLACEHOLDER
  availability: 'Available for new projects',
  intro:
    'AI video editor crafting UGC ads, Pixar-style animations, AI films and AI dramas with Higgsfield, Seedance and Kling. Five years in the edit, four languages.',
  // Showreel: give either a direct video file (e.g. /videos/reel.mp4 placed in /public/videos)
  // or an embed link (YouTube: https://www.youtube.com/embed/ID  ·  Vimeo: https://player.vimeo.com/video/ID)
  showreel: { video: '', embed: '' }, // PLACEHOLDER
  socials: [
    { label: 'Instagram', href: '#' }, // PLACEHOLDER
    { label: 'TikTok', href: '#' },
    { label: 'YouTube', href: '#' },
    { label: 'LinkedIn', href: '#' },
  ],
}

export const about =
  'I turn prompts into *stories.* Five years of editing taught me rhythm, emotion and pace — now I direct AI to do the same. With Higgsfield, Seedance and Kling I build UGC ads, Pixar-style animations, AI films and AI dramas that feel *real,* and I deliver them in English, French, Dutch and German so they land in *every* market.'

export const stats = [
  { value: 5, suffix: '+', label: 'Years in the edit' },
  { value: 4, suffix: '', label: 'Working languages' },
  { value: 150, suffix: '+', label: 'AI videos delivered' }, // PLACEHOLDER
]

// The AI engines shown in the "Toolkit" strip and the hero.
export const engines = ['Higgsfield', 'Seedance', 'Kling']

// color = flat colour of the frame shown until a real preview/poster is added.
// preview = short muted loop that plays on hover (e.g. /videos/glow.mp4)
// video / embed = what opens in the player when the card is clicked
// All project titles/clients below are PLACEHOLDERS — replace with real work.
export const projects = [
  {
    title: 'Glow in 7 Days',
    client: 'Skincare brand — AI UGC ad',
    category: 'UGC Ad',
    year: '2026',
    role: 'Seedance · Edit · Captions',
    color: '#1C1C1F',
    preview: '',
    video: '',
    embed: '',
  },
  {
    title: 'Bubbles & the Moon',
    client: 'Kids brand — animated ad',
    category: 'Pixar-style',
    year: '2026',
    role: 'Higgsfield · Kling · Sound',
    color: '#E9E4DA',
    preview: '',
    video: '',
    embed: '',
  },
  {
    title: 'The Last Signal',
    client: 'Sci-fi short film',
    category: 'AI Film',
    year: '2025',
    role: 'Kling · Seedance · Grade',
    color: '#2BFF88',
    preview: '',
    video: '',
    embed: '',
  },
  {
    title: 'Married to a Stranger',
    client: 'Vertical AI drama — Ep. 1–10',
    category: 'AI Drama',
    year: '2026',
    role: 'Higgsfield · Edit · Voice',
    color: '#2A2723',
    preview: '',
    video: '',
    embed: '',
  },
  {
    title: 'Real Talk Hook',
    client: 'Supplement brand — paid social',
    category: 'UGC Ad',
    year: '2025',
    role: 'Seedance · Hooks · Motion',
    color: '#E9E4DA',
    preview: '',
    video: '',
    embed: '',
  },
  {
    title: 'Four Tongues',
    client: 'One ad, four languages',
    category: 'UGC Ad',
    year: '2025',
    role: 'Localised EN / FR / NL / DE',
    color: '#1C1C1F',
    preview: '',
    video: '',
    embed: '',
  },
]

export const languages = [
  { code: 'EN', name: 'English', hello: 'Hello.' },
  { code: 'FR', name: 'Français', hello: 'Bonjour.' },
  { code: 'NL', name: 'Nederlands', hello: 'Hoi.' },
  { code: 'DE', name: 'Deutsch', hello: 'Guten Tag.' },
]

export const services = [
  {
    title: 'AI UGC Ads',
    text: 'Realistic AI creators, scroll-stopping hooks, product shots and direct-response structure — performance ads for TikTok, Reels and Meta without a single shoot.',
    tags: ['Hooks', 'AI creators', 'Meta / TikTok'],
  },
  {
    title: 'Pixar-style 3D Ads',
    text: 'Warm, character-driven animated stories that make a brand lovable — consistent characters, expressive motion and family-friendly polish.',
    tags: ['3D characters', 'Storytelling', 'Brand mascots'],
  },
  {
    title: 'AI Films',
    text: 'Cinematic short films built shot by shot — world-building, consistent characters, camera moves, grade and sound that feel like real cinema.',
    tags: ['Short films', 'Trailers', 'Music videos'],
  },
  {
    title: 'AI Drama Series',
    text: 'Episodic vertical dramas with cliffhangers that keep viewers swiping to the next episode — script, characters, voices and edit.',
    tags: ['Vertical', 'Episodic', 'Cliffhangers'],
  },
  {
    title: 'Prompting & Generation',
    text: 'Shot lists, start and end frames, and precise prompts in Higgsfield, Seedance and Kling — so every clip matches the brief, not the other way round.',
    tags: ['Higgsfield', 'Seedance', 'Kling'],
  },
  {
    title: 'Edit, Sound & Localisation',
    text: 'Pacing, music, SFX, voice-over and subtitles — and native versions in English, French, Dutch and German from one master edit.',
    tags: ['EN', 'FR', 'NL', 'DE'],
  },
]

export const process = [
  { step: 'Brief', text: 'Goals, audience, references and the feeling you want people to leave with. Then a script and shot list.' },
  { step: 'Generate', text: 'Characters, frames and clips prompted in Higgsfield, Seedance and Kling — picked for consistency and realism.' },
  { step: 'Edit', text: 'Pacing, sound design, voice, music and captions come together. Two focused rounds of feedback.' },
  { step: 'Deliver', text: '9:16, 1:1 and 16:9 masters, hook variations and language versions — ready to run.' },
]

// Toolkit strip (AI engines first, then editing tools — edit freely)
export const tools = ['Higgsfield', 'Seedance', 'Kling', 'CapCut', 'Premiere Pro', 'After Effects']
