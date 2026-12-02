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
  email: 'mahnooranas014@gmail.com',
  location: 'Remote — worldwide', // PLACEHOLDER
  availability: 'Available for new projects',
  intro:
    'AI video editor crafting UGC ads, Pixar-style animations, AI films and AI dramas with Higgsfield, Seedance and Kling. Five years in the edit, four languages.',
  // Showreel: give either a direct video file (e.g. /videos/reel.mp4 placed in /public/videos)
  // or an embed link (YouTube: https://www.youtube.com/embed/ID  ·  Vimeo: https://player.vimeo.com/video/ID)
  // loop = silent montage that plays inside the showreel frame (built from the ads below).
  // Add a full showreel with sound as video (/videos/reel.mp4) or embed (YouTube / Vimeo) to make it open in the player.
  showreel: { loop: '/videos/reel-loop.mp4', poster: '/posters/reel-loop.webp', video: '', embed: '' },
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

// Category filters shown above the work grid (in this order).
export const categories = ['AI UGC', 'AI Story', 'Pixar 3D', 'Podcast', 'Beauty', 'E-com', 'UGC', 'Short-form', 'TikTok', 'VSL']

// Each project has three files in /public, all named after its slug:
//   /videos/<slug>.mp4    full ad (720p, compressed)  -> opens in the player
//   /previews/<slug>.mp4  6 s muted loop              -> plays on hover
//   /posters/<slug>.webp  still frame                 -> shown before hover
// w / h = original frame size (sets the player shape), duration in seconds, lang = optional market badge.
const item = (slug, title, client, category, w, h, duration, lang = '') => ({
  slug, title, client, category, w, h, duration, lang,
  video: `/videos/${slug}.mp4`,
  preview: `/previews/${slug}.mp4`,
  poster: `/posters/${slug}.webp`,
})

export const projects = [
  item('facial-roller', 'Facial Roller', 'Skincare device · AI creator, before / after', 'AI UGC', 1080, 1920, 30.7),
  item('nymera-calmrise', 'Nymera CalmRise', 'Wake-up wearable · AI UGC story ad', 'AI UGC', 1080, 1920, 69.8),
  item('resilia-story', 'Resilia — “The Phone Call”', 'Aged garlic supplement · AI drama ad', 'AI Story', 1080, 1920, 308.2),
  item('everwell-story', 'Everwell — “I Was Up”', 'Men’s health supplement · AI story ad', 'AI Story', 1080, 1390, 162.4),
  item('skin-ingredients', 'Talking Ingredients', 'Anti-ageing serum · Pixar-style 3D ad', 'Pixar 3D', 1000, 1776, 51.2),
  item('lukas-3d', '“The Man I Was”', 'Wellness cleanse · Pixar-style 3D story', 'Pixar 3D', 1080, 1920, 107.0),
  item('everwell-podcast', 'The Doctor’s Podcast', 'Everwell · AI podcast ad', 'Podcast', 1080, 1920, 236.0),
  item('joanna-podcast', 'Trust — Joanna', 'AI podcast creator · trust hook', 'Podcast', 1080, 1920, 19.0),
  item('neome-wand', 'NEOME Light Wand', 'Red-light skincare · beauty UGC', 'Beauty', 1080, 1920, 27.0),
  item('luuma-mask', 'LUUMA Collagen Mask', 'Sheet mask · beauty ad for Germany', 'Beauty', 1080, 1920, 50.0, 'DE'),
  item('lightsaber', 'Lightsaber 3.0', 'Saber Masters · e-com product ad', 'E-com', 1080, 1350, 36.0),
  item('petes-pasta', 'Pete’s Pasta', 'Low-carb pasta · e-com ad', 'E-com', 1080, 1920, 35.0),
  item('vetpets-wipes', 'Vetpets FreshWipes', 'Pet dental care · UGC ad', 'UGC', 1080, 1350, 50.0),
  item('tree-of-life', 'Tree of Life', 'Handmade wall art · UGC ad', 'UGC', 1080, 1350, 37.0),
  item('nad-story', 'NAD+ — “Exhaustion”', 'Energy supplement · short-form story', 'Short-form', 1080, 1440, 60.0),
  item('puffle-quilt', 'Puffle Adventure Quilt', 'Outdoor gear · short-form ad', 'Short-form', 1080, 1350, 57.0),
  item('airtag', 'Car Tracker', 'Car security · TikTok ad for Germany', 'TikTok', 1440, 2560, 37.0, 'DE'),
  item('toothpaste', 'Fluoride-free Toothpaste', 'Oral care · TikTok ad', 'TikTok', 720, 1280, 28.0),
  item('eyepods-vsl', 'Eyepods', 'Under-eye patches · video sales letter', 'VSL', 1080, 1350, 261.0),
  item('glumi-vsl', 'Glumi Soap', 'Body-care soap · AI video sales letter', 'VSL', 1080, 1934, 326.0),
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
