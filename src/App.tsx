import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from 'react';
import {
  X,
  ArrowUpRight,
  Sun,
  Flame,
  Eye,
  Heart,
  Check,
  Sparkles,
  RotateCcw,
  Volume2,
  VolumeX,
  Trash2,
  Bookmark,
  Calendar,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// Asset Registry (Generated via generate_image)
// ---------------------------------------------------------------------------
const IMAGES = {
  heroPortrait: '/src/assets/images/hero_editorial_portrait_1797833916793.jpg',
  solitaireRing: '/src/assets/images/loupe_solitaire_ring_1797833917728.jpg',
  teardropPendant: '/src/assets/images/loupe_teardrop_pendant_1797833914657.jpg',
  cuffMacro: '/src/assets/images/lookbook_cuff_macro_1797833917931.jpg',
  earringsEditorial: '/src/assets/images/lookbook_earrings_editorial_1797833917725.jpg',
  ringEditorial: '/src/assets/images/lookbook_ring_editorial_1797833919176.jpg',
} as const;

// ---------------------------------------------------------------------------
// Types & Curated Maison Data
// ---------------------------------------------------------------------------
interface LoupeAnnotation {
  id: string;
  label: string;
  detail: string;
  // Coordinates inside the 0..100 square SVG viewBox
  targetX: number;
  targetY: number;
  labelX: number;
  labelY: number;
  align: 'left' | 'right';
}

interface Specimen {
  id: 'solitaire' | 'pendant';
  index: string;
  title: string;
  subtitle: string;
  image: string;
  carat: string;
  specs: Array<{ label: string; value: string }>;
  annotations: LoupeAnnotation[];
  story: string;
}

interface CollectionPiece {
  id: string;
  plate: string;
  title: string;
  collection: string;
  material: string;
  carat: string;
  year: string;
  price: number;
  studioImage: string;
  editorialImage: string;
  editorialZoomClass?: string;
  editorialFilter?: string;
  aspectClass: string;
  offsetClass: string;
  description: string;
  provenance: string;
  setting: string;
  leadTime: string;
  sizes: string[];
  sizeLabel: string;
}

type MetalKey = 'champagne' | 'platinum' | 'roselilac';
type CutKey = 'pear' | 'oval' | 'emerald';
type ViewMode = 'crown' | 'profile';

interface SavedLookbookItem {
  kind: 'piece';
  key: string;
  pieceId: string;
  title: string;
  plate: string;
  image: string;
  material: string;
  carat: string;
  size: string;
  price: number;
  savedAt: number;
}

interface SavedBespokeItem {
  kind: 'bespoke';
  key: string;
  metal: MetalKey;
  cut: CutKey;
  carat: number;
  engraving: string;
  price: number;
  savedAt: number;
}

type SavedCollectionItem = SavedLookbookItem | SavedBespokeItem;

const STORAGE_KEY = 'aurelia_private_collection_v1';

const SPECIMENS: Specimen[] = [
  {
    id: 'solitaire',
    index: 'Specimen I',
    title: 'Solstice Solitaire Ring',
    subtitle: 'Cathedral claw setting in hand-brushed 18k champagne gold',
    image: IMAGES.solitaireRing,
    carat: '2.40 ct',
    story:
      'Conceived as a suspended drop of late-afternoon light, the Solstice balances a finely elongated oval diamond on whisper-thin sculpted claw prongs. The satin-brushed shank absorbs glare so every facet reads with quiet architectural fire.',
    specs: [
      { label: 'Carat Weight', value: '2.40 ct' },
      { label: 'Cut Symmetry', value: 'Ideal Oval · 1.42 ratio' },
      { label: 'Colour & Clarity', value: 'E · VVS1' },
      { label: 'Metalwork', value: '18k Brushed Champagne Gold' },
      { label: 'Atelier Hours', value: '38 hrs hand-forged' },
    ],
    annotations: [
      {
        id: 'table',
        label: '57-Facet Table',
        detail: 'Calibrated crown angles maximize warm dispersion across daylight and candlelight.',
        targetX: 63,
        targetY: 46,
        labelX: 16,
        labelY: 16,
        align: 'left',
      },
      {
        id: 'prongs',
        label: 'Talon Claw Prongs',
        detail: 'Four 0.85 mm sculpted prongs taper to a needle edge to expose 92% of the pavilion.',
        targetX: 56,
        targetY: 31,
        labelX: 84,
        labelY: 16,
        align: 'right',
      },
      {
        id: 'shank',
        label: 'Satin-Brushed Shank',
        detail: 'Hand-drawn linear silk grain applied with natural horsehair and micro-abrasive.',
        targetX: 37,
        targetY: 56,
        labelX: 12,
        labelY: 82,
        align: 'left',
      },
      {
        id: 'caustic',
        label: 'Caustic Return',
        detail: 'Light entering through the open cathedral bridge projects crisp prism geometry below.',
        targetX: 70,
        targetY: 66,
        labelX: 86,
        labelY: 84,
        align: 'right',
      },
    ],
  },
  {
    id: 'pendant',
    index: 'Specimen II',
    title: 'L’Aurore Teardrop Pendant',
    subtitle: 'Floating pear-cut solitaire in sculpted gallery bezel',
    image: IMAGES.teardropPendant,
    carat: '3.15 ct',
    story:
      'Cut specifically for luminous softness along the collarbone, L’Aurore pairs a 3.15-carat pear diamond with an ultra-slim hand-burnished champagne bezel. Suspended directly into a gossamer chain, the stone moves like liquid glass against silk.',
    specs: [
      { label: 'Carat Weight', value: '3.15 ct' },
      { label: 'Cut Symmetry', value: 'Antique-Modified Pear · 1.54 ratio' },
      { label: 'Colour & Clarity', value: 'F · IF' },
      { label: 'Metalwork', value: '18k Champagne Gold Bezel' },
      { label: 'Atelier Hours', value: '44 hrs stone-matched' },
    ],
    annotations: [
      {
        id: 'apex',
        label: 'V-Tip Apex Guard',
        detail: 'Precision chamfered point shields the pear tip while preserving an unbroken curve.',
        targetX: 50.5,
        targetY: 41.5,
        labelX: 18,
        labelY: 20,
        align: 'left',
      },
      {
        id: 'chain',
        label: 'Gossamer Cable Link',
        detail: 'Hand-soldered 0.9 mm micro-links engineered for weightless clavicle drape.',
        targetX: 66,
        targetY: 39,
        labelX: 86,
        labelY: 20,
        align: 'right',
      },
      {
        id: 'facets',
        label: 'Star & Kite Facets',
        detail: 'Broad pavilion planes engineered to eliminate bow-tie shadowing under soft light.',
        targetX: 50.5,
        targetY: 59,
        labelX: 14,
        labelY: 82,
        align: 'left',
      },
      {
        id: 'bezel',
        label: 'Burnished Rim',
        detail: 'Knife-edge interior wall softly reflects warm gold tint into the diamond girdle.',
        targetX: 61.5,
        targetY: 63,
        labelX: 84,
        labelY: 82,
        align: 'right',
      },
    ],
  },
];

const COLLECTION: CollectionPiece[] = [
  {
    id: 'solstice-ring',
    plate: 'Plate I',
    title: 'Solstice Solitaire',
    collection: 'Lumière Nocturne',
    material: '18k Champagne Gold',
    carat: '2.40 ct',
    year: '2026',
    price: 18400,
    studioImage: IMAGES.solitaireRing,
    editorialImage: IMAGES.ringEditorial,
    aspectClass: 'aspect-[4/5]',
    offsetClass: 'lg:mt-0',
    description:
      'An architectural oval solitaire lifted above a satin-brushed cathedral band. Engineered for unhurried brilliance, shifting effortlessly from morning chalk light to candlelit velvet.',
    provenance: 'Antwerp · GIA Certified Conflict-Free',
    setting: 'Four sculpted talon claw prongs',
    leadTime: '6 weeks bespoke',
    sizes: ['49', '51', '53', '55', '57'],
    sizeLabel: 'Ring Size (EU)',
  },
  {
    id: 'laurore-pendant',
    plate: 'Plate II',
    title: 'L’Aurore Collar & Drop',
    collection: 'Lumière Nocturne',
    material: '18k Champagne Gold',
    carat: '3.15 ct',
    year: '2026',
    price: 24900,
    studioImage: IMAGES.teardropPendant,
    editorialImage: IMAGES.heroPortrait,
    aspectClass: 'aspect-[3/4]',
    offsetClass: 'lg:mt-28',
    description:
      'A pear-shaped teardrop diamond encased in a hairline gallery bezel, conceived to hover effortlessly at the hollow of the throat or pair with our sculpted gold collar.',
    provenance: 'Place Vendôme Atelier · Paris',
    setting: 'Hand-burnished floating bezel',
    leadTime: '5 weeks bespoke',
    sizes: ['38 cm', '40 cm', '42 cm', '45 cm'],
    sizeLabel: 'Chain Length',
  },
  {
    id: 'vespera-cuff',
    plate: 'Plate III',
    title: 'Vespera Sculpted Cuff',
    collection: 'Formes Silencieuses',
    material: 'Brushed 18k Gold & Marquise',
    carat: '1.92 ctw',
    year: '2026',
    price: 15600,
    studioImage: IMAGES.cuffMacro,
    editorialImage: IMAGES.cuffMacro,
    editorialZoomClass: 'scale-[1.48] object-[54%_48%]',
    editorialFilter: 'contrast(1.1) brightness(0.86) saturate(1.08)',
    aspectClass: 'aspect-[3/4]',
    offsetClass: 'lg:mt-10',
    description:
      'Carved first in beeswax to mirror the undulation of wind-blown travertine, the Vespera cuff is strewn with thirteen flush-set marquise diamonds that catch light only in motion.',
    provenance: 'Hand-cast in Paris · Numbered Edition',
    setting: 'Flush gypsy bezels',
    leadTime: '4 weeks made to order',
    sizes: ['XS (14 cm)', 'S (15.5 cm)', 'M (17 cm)', 'L (18.5 cm)'],
    sizeLabel: 'Wrist Circumference',
  },
  {
    id: 'etoile-drops',
    plate: 'Plate IV',
    title: 'Étoile Chandelier Drops',
    collection: 'Soie de Lilas',
    material: 'Rose Lilac Gold',
    carat: '4.10 ct',
    year: '2026',
    price: 29200,
    studioImage: IMAGES.earringsEditorial,
    editorialImage: IMAGES.ringEditorial,
    aspectClass: 'aspect-[4/5]',
    offsetClass: 'lg:mt-32',
    description:
      'Articulated ribbons of our proprietary rose lilac gold trace the jawline in weightless serpentine movement, terminating in matched pear and round brilliant diamonds.',
    provenance: 'Place Vendôme · Unique Pair',
    setting: 'Micro-pavé & suspended articulated drops',
    leadTime: '8 weeks atelier',
    sizes: ['Clip-On', 'Pierced Post'],
    sizeLabel: 'Fitting',
  },
];

const METALS: Record<
  MetalKey,
  {
    label: string;
    short: string;
    swatch: string;
    gradLight: string;
    gradMid: string;
    gradDark: string;
    stroke: string;
    engraveInk: string;
    priceMultiplier: number;
    alloyNote: string;
  }
> = {
  champagne: {
    label: '18k Champagne Gold',
    short: 'Champagne',
    swatch: 'linear-gradient(135deg, #F0E3C6 0%, #C5A059 52%, #8F6D32 100%)',
    gradLight: '#F3E7CC',
    gradMid: '#C5A059',
    gradDark: '#87662D',
    stroke: '#7A5B26',
    engraveInk: '#5F451A',
    priceMultiplier: 1.0,
    alloyNote: '750‰ pale yellow gold softened with palladium',
  },
  platinum: {
    label: 'Platinum 950',
    short: 'Platinum',
    swatch: 'linear-gradient(135deg, #FFFFFF 0%, #D6DAE2 48%, #8F95A3 100%)',
    gradLight: '#F9FAFC',
    gradMid: '#C9CDD6',
    gradDark: '#7C8290',
    stroke: '#686D78',
    engraveInk: '#4A4E59',
    priceMultiplier: 1.12,
    alloyNote: '950‰ naturally white mirror-satin platinum',
  },
  roselilac: {
    label: 'Rose Lilac Gold',
    short: 'Rose Lilac',
    swatch: 'linear-gradient(135deg, #F7E9EE 0%, #CFAAB6 50%, #966F7D 100%)',
    gradLight: '#F5E4EB',
    gradMid: '#CC9FB0',
    gradDark: '#8E6272',
    stroke: '#7D5463',
    engraveInk: '#5E3B49',
    priceMultiplier: 1.08,
    alloyNote: 'Signature maison alloy with rose copper & lilac whisper',
  },
};

const CUTS: Record<
  CutKey,
  {
    label: string;
    ratio: string;
    facets: string;
    character: string;
    basePrice: number;
  }
> = {
  pear: {
    label: 'Pear',
    ratio: '1.52 : 1',
    facets: '58 facets',
    character: 'Graceful teardrop silhouette',
    basePrice: 12400,
  },
  oval: {
    label: 'Oval',
    ratio: '1.40 : 1',
    facets: '57 facets',
    character: 'Elongated continuous fire',
    basePrice: 11800,
  },
  emerald: {
    label: 'Emerald',
    ratio: '1.38 : 1',
    facets: '50 step facets',
    character: 'Architectural hall of mirrors',
    basePrice: 13200,
  },
};

// ---------------------------------------------------------------------------
// Color Interpolation Helpers for Live Ambient Lighting Engine
// ---------------------------------------------------------------------------
function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpHex(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const bl = Math.round(lerp(b1, b2, t));
  return `rgb(${r}, ${g}, ${bl})`;
}

function formatUsd(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

// ---------------------------------------------------------------------------
// Discreet Web Audio API Gallery Soundscape & Micro-Interaction Engine
// ---------------------------------------------------------------------------
class GalleryAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private chimeTimer: number | null = null;
  private enabled = false;
  private lastSliderTick = 0;
  private initialized = false;

  private init() {
    if (this.initialized) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;

    // Dedicated ambient gallery bus
    const ambientGain = ctx.createGain();
    ambientGain.gain.value = 0.0001;
    this.ambientGain = ambientGain;

    const ambientFilter = ctx.createBiquadFilter();
    ambientFilter.type = 'lowpass';
    ambientFilter.frequency.value = 460;
    ambientFilter.Q.value = 0.7;
    this.ambientFilter = ambientFilter;

    ambientGain.connect(ambientFilter);
    ambientFilter.connect(masterGain);

    // Subtle slow-breathing filter LFO
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.075;
    lfoGain.gain.value = 95;
    lfo.connect(lfoGain);
    lfoGain.connect(ambientFilter.frequency);
    lfo.start();

    // Warm, ethereal Fmaj9 gallery chord drone
    const freqs = [
      { f: 87.31, type: 'sine' as OscillatorType, g: 0.16, det: -2.2 },
      { f: 130.81, type: 'sine' as OscillatorType, g: 0.11, det: 1.8 },
      { f: 164.81, type: 'triangle' as OscillatorType, g: 0.045, det: -1.4 },
      { f: 196.0, type: 'sine' as OscillatorType, g: 0.07, det: 2.4 },
      { f: 220.0, type: 'sine' as OscillatorType, g: 0.055, det: -1.9 },
    ];

    for (const note of freqs) {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = note.type;
      osc.frequency.value = note.f;
      osc.detune.value = note.det;
      oscGain.gain.value = note.g;
      osc.connect(oscGain);
      oscGain.connect(ambientGain);
      osc.start();
    }

    // Soft filtered pink-noise museum air bed
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.02;
      b6 = white * 0.115926;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const airFilter = ctx.createBiquadFilter();
    airFilter.type = 'bandpass';
    airFilter.frequency.value = 720;
    airFilter.Q.value = 0.65;

    const airGain = ctx.createGain();
    airGain.gain.value = 0.09;

    noise.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(ambientGain);
    noise.start();

    this.initialized = true;
  }

  private scheduleChime() {
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
    }
    if (!this.enabled) return;

    const delay = 6500 + Math.random() * 7500;
    this.chimeTimer = window.setTimeout(() => {
      if (!this.enabled) return;
      this.playGalleryOvertones();
      this.scheduleChime();
    }, delay);
  }

  private playGalleryOvertones() {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const notes = [523.25, 659.25, 698.46, 880.0, 1046.5];
    const freq = notes[Math.floor(Math.random() * notes.length)];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const oscOver = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    oscOver.type = 'sine';
    oscOver.frequency.setValueAtTime(freq * 2.002, now);

    const overGain = this.ctx.createGain();
    overGain.gain.value = 0.22;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.024, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 4.8);

    osc.connect(env);
    oscOver.connect(overGain);
    overGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    oscOver.start(now);
    osc.stop(now + 5.0);
    oscOver.stop(now + 5.0);
  }

  public setEnabled(next: boolean, lightT = 0.64) {
    if (next) {
      this.init();
    }
    this.enabled = next;
    if (!this.ctx || !this.masterGain || !this.ambientGain) return;

    if (this.ctx.state === 'suspended' && next) {
      this.ctx.resume().catch(() => {});
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.cancelScheduledValues(now);

    if (next) {
      this.setLightTone(lightT);
      this.masterGain.gain.setTargetAtTime(0.75, now, 0.28);
      this.ambientGain.gain.setTargetAtTime(0.28, now, 0.65);
      this.playGalleryOvertones();
      this.scheduleChime();
    } else {
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.18);
      this.ambientGain.gain.setTargetAtTime(0.0001, now, 0.25);
      if (this.chimeTimer !== null) {
        window.clearTimeout(this.chimeTimer);
        this.chimeTimer = null;
      }
    }
  }

  public setLightTone(lightT: number) {
    if (!this.ctx || !this.ambientFilter) return;
    const cutoff = lerp(290, 680, Math.max(0, Math.min(1, lightT)));
    this.ambientFilter.frequency.setTargetAtTime(cutoff, this.ctx.currentTime, 0.35);
  }

  public tick() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1480, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.045);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.04, now + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  public sliderTick(pitchRatio = 0.5) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const perfNow = performance.now();
    if (perfNow - this.lastSliderTick < 85) return;
    this.lastSliderTick = perfNow;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    const baseFreq = 620 + pitchRatio * 560;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.85, now + 0.032);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.018, now + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  public velvetSlide(open: boolean) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(open ? 196 : 262, now);
    osc.frequency.exponentialRampToValueAtTime(open ? 293.66 : 174.61, now + 0.28);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.03, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  public saveChime() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const notes = [880, 1318.51];
    notes.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const start = now + idx * 0.075;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start);
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(0.045, start + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);
      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 0.95);
    });
  }

  public confirmChord() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const chord = [349.23, 440, 523.25, 659.25];
    chord.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const start = now + idx * 0.09;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start);
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(0.036, start + 0.05);
      env.gain.exponentialRampToValueAtTime(0.0001, start + 1.9);
      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 2.0);
    });
  }

  public dispose() {
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.initialized = false;
  }
}

// ---------------------------------------------------------------------------
// Miniature SVG Ring Thumbnail for Private Collection Drawer
// ---------------------------------------------------------------------------
function MiniRingThumb({ metal, cut }: { metal: MetalKey; cut: CutKey }) {
  const m = METALS[metal];
  return (
    <div className="w-20 h-24 shrink-0 bg-[#291F31] border border-[#C5A059]/25 flex items-center justify-center p-2">
      <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`mini-${metal}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={m.gradLight} />
            <stop offset="55%" stopColor={m.gradMid} />
            <stop offset="100%" stopColor={m.gradDark} />
          </linearGradient>
        </defs>
        <rect x="4" y="37" width="72" height="6" rx="2" fill={`url(#mini-${metal})`} />
        {cut === 'pear' && (
          <path
            d="M40 12 C48 25, 57 33, 57 44 C57 55, 49.5 62, 40 62 C30.5 62, 23 55, 23 44 C23 33, 32 25, 40 12 Z"
            fill="#F4F0F8"
            stroke={m.gradDark}
            strokeWidth="1.4"
          />
        )}
        {cut === 'oval' && (
          <ellipse
            cx="40"
            cy="40"
            rx="16"
            ry="23"
            fill="#F4F0F8"
            stroke={m.gradDark}
            strokeWidth="1.4"
          />
        )}
        {cut === 'emerald' && (
          <polygon
            points="30,17 50,17 56,23 56,57 50,63 30,63 24,57 24,23"
            fill="#F4F0F8"
            stroke={m.gradDark}
            strokeWidth="1.4"
          />
        )}
        <path
          d="M 40 24 L 40 52 M 31 38 L 49 38"
          stroke="#FFFFFF"
          strokeWidth="1"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Resilient Editorial Image Component (Zero-Broken-Image Policy)
// ---------------------------------------------------------------------------
function EditorialImage({
  src,
  alt,
  className = '',
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2ECE3] via-[#E6DFF0] to-[#DFD4C4] text-[#1E1624]/60 ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 mb-3 text-[#C5A059]" strokeWidth={1.25} />
        <span className="font-serif italic text-lg">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}

// ---------------------------------------------------------------------------
// Magnetic Custom Cursor (Desktop fine-pointer only, rAF spring physics)
// ---------------------------------------------------------------------------
function MagneticCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('aurelia-custom-cursor-active');
      return;
    }
    document.body.classList.add('aurelia-custom-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let currentLabel = '';
    let pressed = false;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const cursorHost = el?.closest('[data-cursor]') as HTMLElement | null;
      const nextLabel = cursorHost?.getAttribute('data-cursor') || '';

      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        if (labelRef.current) {
          labelRef.current.textContent = nextLabel;
        }
        if (cursorRef.current) {
          cursorRef.current.dataset.mode = nextLabel ? 'pill' : 'ring';
        }
      }
    };

    const handleDown = () => {
      pressed = true;
    };
    const handleUp = () => {
      pressed = false;
    };
    const handleLeave = () => {
      targetX = -100;
      targetY = -100;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (cursorRef.current) {
        const scale = pressed ? 0.88 : 1;
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('aurelia-custom-cursor-active');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      data-mode="ring"
      aria-hidden="true"
      className="fixed top-0 left-0 z-[100] pointer-events-none select-none flex items-center justify-center transition-[width,height,background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] w-3 h-3 rounded-full border border-[#C5A059] bg-transparent data-[mode=pill]:w-auto data-[mode=pill]:h-auto data-[mode=pill]:px-4 data-[mode=pill]:py-1.5 data-[mode=pill]:bg-[#FAF7F2]/75 data-[mode=pill]:backdrop-blur-md data-[mode=pill]:border-[#C5A059]/70 data-[mode=pill]:shadow-[0_8px_24px_rgba(30,22,36,0.14)]"
    >
      <span
        ref={labelRef}
        className="text-[9px] font-sans font-medium tracking-[0.26em] uppercase text-[#1E1624] opacity-0 transition-opacity duration-200 [div[data-mode='pill']>&]:opacity-100 whitespace-nowrap"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// High-Craft Architectural SVG Bespoke Ring Preview
// ---------------------------------------------------------------------------
function BespokeRingSVG({
  metal,
  cut,
  carat,
  engraving,
  view,
  lightT,
  tilt,
}: {
  metal: MetalKey;
  cut: CutKey;
  carat: number;
  engraving: string;
  view: ViewMode;
  lightT: number; // 0 candlelight -> 1 daylight
  tilt: { x: number; y: number };
}) {
  const m = METALS[metal];
  const scaleFactor = 0.78 + ((carat - 1.5) / 2.5) * 0.42;
  const fireWarmth = 1 - lightT;
  const glintShiftX = tilt.x * 16;
  const glintShiftY = tilt.y * 12;

  // Dynamic diamond fire tints shifting from Candlelight amber to Daylight lilac-ice
  const facetA = lerpHex('#FFF6DF', '#F4F8FF', lightT);
  const facetB = lerpHex('#EAD3A8', '#E6DFF0', lightT);
  const facetC = lerpHex('#D4B584', '#C5CBD8', lightT);
  const facetD = lerpHex('#FFFDF7', '#FFFFFF', lightT);
  const facetDeep = lerpHex('#8C7055', '#6E6980', lightT);

  const displayEngraving = engraving.trim() || 'Pour Toujours';

  if (view === 'profile') {
    return (
      <svg
        viewBox="0 0 560 440"
        className="w-full h-full max-h-[440px] overflow-visible select-none"
        role="img"
        aria-label={`${m.label} ring with ${CUTS[cut].label} cut diamond in profile view`}
      >
        <defs>
          <linearGradient id="metalBandOuter" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={m.gradLight} />
            <stop offset="42%" stopColor={m.gradMid} />
            <stop offset="78%" stopColor={m.gradDark} />
            <stop offset="100%" stopColor={m.gradMid} />
          </linearGradient>
          <linearGradient id="metalBandInner" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={m.gradDark} />
            <stop offset="50%" stopColor={m.gradLight} />
            <stop offset="100%" stopColor={m.gradDark} />
          </linearGradient>
          <radialGradient id="plinthShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1E1624" stopOpacity={0.18 + fireWarmth * 0.1} />
            <stop offset="100%" stopColor="#1E1624" stopOpacity="0" />
          </radialGradient>
          <path
            id="innerEngravingArc"
            d="M 162 292 C 210 342, 350 342, 398 292"
            fill="none"
          />
          <filter id="gemGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ground ambient contact shadow shifting with light temperature */}
        <ellipse
          cx={280 + (lightT - 0.5) * 32}
          cy="366"
          rx="156"
          ry="18"
          fill="url(#plinthShadow)"
          className="transition-all duration-500"
        />

        {/* Rear interior band half showing live engraving */}
        <path
          d="M 134 252 C 134 328, 198 352, 280 352 C 362 352, 426 328, 426 252 C 426 232, 412 222, 398 228 C 398 292, 348 320, 280 320 C 212 320, 162 292, 162 228 C 148 222, 134 232, 134 252 Z"
          fill="url(#metalBandInner)"
          stroke={m.stroke}
          strokeWidth="0.7"
          opacity="0.92"
        />

        {/* Inner curved band engraving */}
        <text
          fill={m.engraveInk}
          fontFamily="Cormorant Garamond, serif"
          fontStyle="italic"
          fontSize="17"
          letterSpacing="2.4"
          textAnchor="middle"
          opacity="0.86"
        >
          <textPath href="#innerEngravingArc" startOffset="50%">
            {displayEngraving}
          </textPath>
        </text>

        {/* Outer cathedral band arches */}
        <path
          d="M 128 248 C 128 166, 200 132, 244 132 L 244 152 C 206 154, 152 184, 152 248 C 152 308, 208 338, 280 338 C 352 338, 408 308, 408 248 C 408 184, 354 154, 316 152 L 316 132 C 360 132, 432 166, 432 248 C 432 326, 366 364, 280 364 C 194 364, 128 326, 128 248 Z"
          fill="url(#metalBandOuter)"
          stroke={m.stroke}
          strokeWidth="0.9"
          className="transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />

        {/* Fine satin reflection arc along outer band */}
        <path
          d="M 140 248 C 140 318, 204 352, 280 352 C 356 352, 420 318, 420 248"
          fill="none"
          stroke={m.gradLight}
          strokeWidth="1.2"
          opacity="0.65"
        />

        {/* Gallery collar & bridge */}
        <g
          transform={`translate(280, 126) scale(${scaleFactor})`}
          className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          {/* Side gallery seat */}
          <path
            d="M -38 22 C -26 6, 26 6, 38 22 L 32 32 C 18 20, -18 20, -32 32 Z"
            fill="url(#metalBandOuter)"
            stroke={m.stroke}
            strokeWidth="0.8"
          />
          {/* Left & right sculpted talon prongs */}
          <path
            d="M -34 24 C -40 4, -46 -18, -32 -28 C -30 -24, -34 -8, -24 22 Z"
            fill="url(#metalBandOuter)"
            stroke={m.stroke}
            strokeWidth="0.7"
          />
          <path
            d="M 34 24 C 40 4, 46 -18, 32 -28 C 30 -24, 34 -8, 24 22 Z"
            fill="url(#metalBandOuter)"
            stroke={m.stroke}
            strokeWidth="0.7"
          />

          {/* Side-view stone pavilion + crown shaped to cut */}
          <g transform={`translate(${glintShiftX * 0.1}, ${glintShiftY * 0.08})`}>
            {/* Pavilion facets */}
            <polygon
              points={
                cut === 'emerald'
                  ? '-44,-24 44,-24 28,6 0,20 -28,6'
                  : '-48,-24 48,-24 0,24'
              }
              fill={facetC}
              stroke={facetDeep}
              strokeWidth="0.6"
              opacity="0.95"
            />
            <polygon
              points={
                cut === 'emerald'
                  ? '-44,-24 -18,-24 -12,12 -28,6'
                  : '-48,-24 -16,-24 0,24'
              }
              fill={facetB}
              opacity="0.9"
            />
            <polygon
              points={
                cut === 'emerald'
                  ? '18,-24 44,-24 28,6 12,12'
                  : '16,-24 48,-24 0,24'
              }
              fill={facetA}
              opacity="0.92"
            />
            {/* Crown facets */}
            <polygon
              points={
                cut === 'emerald'
                  ? '-44,-24 -30,-42 30,-42 44,-24'
                  : cut === 'pear'
                    ? '-48,-24 -26,-44 22,-48 48,-24'
                    : '-48,-24 -28,-44 28,-44 48,-24'
              }
              fill={facetD}
              stroke={facetDeep}
              strokeWidth="0.6"
            />
            <polygon
              points={
                cut === 'emerald'
                  ? '-30,-42 0,-42 12,-24 -44,-24'
                  : '-26,-44 4,-44 0,-24 -48,-24'
              }
              fill={facetA}
              opacity="0.88"
            />
            <polygon
              points={
                cut === 'emerald'
                  ? '0,-42 30,-42 44,-24 12,-24'
                  : '4,-44 26,-44 48,-24 0,-24'
              }
              fill={facetB}
              opacity="0.8"
            />
            {/* Scintillation glint star */}
            <g
              transform={`translate(${-18 + glintShiftX * 0.45}, -38)`}
              filter="url(#gemGlow)"
              opacity={0.78 + fireWarmth * 0.2}
            >
              <path
                d="M 0 -14 L 1.6 -1.6 L 14 0 L 1.6 1.6 L 0 14 L -1.6 1.6 L -14 0 L -1.6 -1.6 Z"
                fill="#FFFFFF"
              />
            </g>
          </g>
        </g>

        {/* Quiet technical dimension ticks */}
        <line x1="128" y1="392" x2="432" y2="392" stroke={m.gradMid} strokeWidth="0.7" opacity="0.55" />
        <line x1="128" y1="386" x2="128" y2="398" stroke={m.gradMid} strokeWidth="0.7" opacity="0.55" />
        <line x1="432" y1="386" x2="432" y2="398" stroke={m.gradMid} strokeWidth="0.7" opacity="0.55" />
        <text
          x="280"
          y="412"
          textAnchor="middle"
          fill="#1E1624"
          opacity="0.6"
          fontSize="10"
          letterSpacing="2.2"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          1.8 MM CATHEDRAL PROFILE · {carat.toFixed(2)} CT
        </text>
      </svg>
    );
  }

  // Crown (overhead architectural solitaire) view
  return (
    <svg
      viewBox="0 0 560 440"
      className="w-full h-full max-h-[440px] overflow-visible select-none"
      role="img"
      aria-label={`${m.label} ring with ${CUTS[cut].label} cut diamond in crown view`}
    >
      <defs>
        <linearGradient id="shankCrownGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={m.gradDark} />
          <stop offset="30%" stopColor={m.gradLight} />
          <stop offset="68%" stopColor={m.gradMid} />
          <stop offset="100%" stopColor={m.gradDark} />
        </linearGradient>
        <linearGradient id="bandSheen" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={m.gradLight} stopOpacity="0.1" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity={0.35 + lightT * 0.25} />
          <stop offset="100%" stopColor={m.gradLight} stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="crownHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={lerpHex('#F6D89B', '#E6DFF0', lightT)} stopOpacity={0.36 + fireWarmth * 0.16} />
          <stop offset="65%" stopColor={lerpHex('#E9C58B', '#D6CFE3', lightT)} stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="crownShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1E1624" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1E1624" stopOpacity="0" />
        </radialGradient>
        <filter id="starSparkle" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ambient halo reflecting candlelight vs daylight */}
      <circle
        cx={280 + glintShiftX * 0.6}
        cy={212 + glintShiftY * 0.5}
        r="148"
        fill="url(#crownHalo)"
        className="transition-all duration-500"
      />

      {/* Directional drop shadow under band */}
      <rect
        x={38 + (lightT - 0.5) * 20}
        y={202 + (1 - lightT) * 10}
        width="484"
        height="48"
        rx="24"
        fill="url(#crownShadow)"
      />

      {/* Tapered horizontal ring shank */}
      <path
        d="M 28 196 L 208 202 L 208 222 L 28 228 Z"
        fill="url(#shankCrownGrad)"
        stroke={m.stroke}
        strokeWidth="0.7"
        className="transition-all duration-500"
      />
      <path
        d="M 532 196 L 352 202 L 352 222 L 532 228 Z"
        fill="url(#shankCrownGrad)"
        stroke={m.stroke}
        strokeWidth="0.7"
        className="transition-all duration-500"
      />
      {/* Whisper-fine satin reflection line */}
      <line x1="36" y1="206" x2="210" y2="209" stroke="url(#bandSheen)" strokeWidth="3" />
      <line x1="350" y1="209" x2="524" y2="206" stroke="url(#bandSheen)" strokeWidth="3" />

      {/* Center Stone & Prong Assembly */}
      <g
        transform={`translate(280, 212) scale(${scaleFactor})`}
        className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      >
        {/* Subtle inner gallery ring */}
        <ellipse
          cx="0"
          cy="0"
          rx={cut === 'emerald' ? 54 : 56}
          ry={cut === 'emerald' ? 74 : 78}
          fill="none"
          stroke={m.gradDark}
          strokeWidth="2.4"
          opacity="0.75"
        />

        {/* Cut-specific prongs */}
        {cut === 'pear' && (
          <g fill="url(#shankCrownGrad)" stroke={m.stroke} strokeWidth="0.9">
            {/* V-tip apex guard */}
            <path d="M -14 -82 L 0 -101 L 14 -82 L 8 -76 L 0 -91 L -8 -76 Z" />
            {/* 4 side/bottom claw prongs */}
            <ellipse cx="-48" cy="18" rx="6" ry="9" transform="rotate(-24 -48 18)" />
            <ellipse cx="48" cy="18" rx="6" ry="9" transform="rotate(24 48 18)" />
            <ellipse cx="-32" cy="70" rx="6" ry="9" transform="rotate(32 -32 70)" />
            <ellipse cx="32" cy="70" rx="6" ry="9" transform="rotate(-32 32 70)" />
          </g>
        )}

        {cut === 'oval' && (
          <g fill="url(#shankCrownGrad)" stroke={m.stroke} strokeWidth="0.9">
            <ellipse cx="-38" cy="-60" rx="6" ry="10" transform="rotate(36 -38 -60)" />
            <ellipse cx="38" cy="-60" rx="6" ry="10" transform="rotate(-36 38 -60)" />
            <ellipse cx="-38" cy="60" rx="6" ry="10" transform="rotate(-36 -38 60)" />
            <ellipse cx="38" cy="60" rx="6" ry="10" transform="rotate(36 38 60)" />
          </g>
        )}

        {cut === 'emerald' && (
          <g fill="url(#shankCrownGrad)" stroke={m.stroke} strokeWidth="0.9">
            <polygon points="-58,-58 -40,-76 -33,-69 -51,-51" />
            <polygon points="58,-58 40,-76 33,-69 51,-51" />
            <polygon points="-58,58 -40,76 -33,69 -51,51" />
            <polygon points="58,58 40,76 33,69 51,51" />
          </g>
        )}

        {/* PEAR CUT GEOMETRY */}
        {cut === 'pear' && (
          <g className="transition-opacity duration-300">
            <path
              d="M 0 -94 C 24 -52, 60 -10, 60 28 C 60 66, 33 88, 0 88 C -33 88, -60 66, -60 28 C -60 -10, -24 -52, 0 -94 Z"
              fill={facetC}
              stroke={facetDeep}
              strokeWidth="1"
            />
            {/* Outer kite & bezel facets */}
            <polygon points="0,-94 24,-36 0,-42" fill={facetD} opacity="0.95" />
            <polygon points="0,-94 -24,-36 0,-42" fill={facetA} opacity="0.9" />
            <polygon points="24,-36 58,20 28,22 0,-42" fill={facetB} opacity="0.88" />
            <polygon points="-24,-36 -58,20 -28,22 0,-42" fill={facetD} opacity="0.9" />
            <polygon points="58,20 38,72 28,22" fill={facetC} opacity="0.92" />
            <polygon points="-58,20 -38,72 -28,22" fill={facetA} opacity="0.85" />
            <polygon points="38,72 0,88 18,56 28,22" fill={facetD} opacity="0.95" />
            <polygon points="-38,72 0,88 -18,56 -28,22" fill={facetB} opacity="0.9" />
            <polygon points="0,88 18,56 -18,56" fill={facetDeep} opacity="0.22" />
            {/* Table center */}
            <path
              d="M 0 -46 C 14 -20, 32 4, 32 24 C 32 44, 18 58, 0 58 C -18 58, -32 44, -32 24 C -32 4, -14 -20, 0 -46 Z"
              fill={facetD}
              stroke={facetDeep}
              strokeWidth="0.6"
              opacity="0.72"
            />
            {/* Subtle bow-tie interior depth */}
            <polygon points="-26,18 0,24 -20,38" fill={facetDeep} opacity={0.14 + fireWarmth * 0.08} />
            <polygon points="26,18 0,24 20,38" fill={facetDeep} opacity={0.14 + fireWarmth * 0.08} />
          </g>
        )}

        {/* OVAL CUT GEOMETRY */}
        {cut === 'oval' && (
          <g className="transition-opacity duration-300">
            <ellipse
              cx="0"
              cy="0"
              rx="60"
              ry="84"
              fill={facetC}
              stroke={facetDeep}
              strokeWidth="1"
            />
            {/* Star & brilliant facets radiating from center */}
            <polygon points="0,-84 26,-62 0,-46" fill={facetD} opacity="0.95" />
            <polygon points="0,-84 -26,-62 0,-46" fill={facetB} opacity="0.9" />
            <polygon points="26,-62 56,-22 32,-16 0,-46" fill={facetA} opacity="0.9" />
            <polygon points="-26,-62 -56,-22 -32,-16 0,-46" fill={facetD} opacity="0.92" />
            <polygon points="56,-22 60,18 32,16 32,-16" fill={facetC} opacity="0.9" />
            <polygon points="-56,-22 -60,18 -32,16 -32,-16" fill={facetB} opacity="0.88" />
            <polygon points="60,18 34,62 0,46 32,16" fill={facetD} opacity="0.9" />
            <polygon points="-60,18 -34,62 0,46 -32,16" fill={facetA} opacity="0.85" />
            <polygon points="34,62 0,84 0,46" fill={facetB} opacity="0.9" />
            <polygon points="-34,62 0,84 0,46" fill={facetD} opacity="0.95" />
            {/* Inner brilliant table */}
            <ellipse
              cx="0"
              cy="0"
              rx="32"
              ry="48"
              fill={facetD}
              stroke={facetDeep}
              strokeWidth="0.6"
              opacity="0.72"
            />
            <polygon points="-28,-8 0,0 -26,12" fill={facetDeep} opacity={0.14 + fireWarmth * 0.08} />
            <polygon points="28,-8 0,0 26,12" fill={facetDeep} opacity={0.14 + fireWarmth * 0.08} />
            <line x1="-22" y1="-34" x2="22" y2="34" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.8" />
            <line x1="22" y1="-34" x2="-22" y2="34" stroke={facetDeep} strokeWidth="0.5" opacity="0.3" />
          </g>
        )}

        {/* EMERALD STEP-CUT GEOMETRY */}
        {cut === 'emerald' && (
          <g className="transition-opacity duration-300">
            <polygon
              points="-38,-78 38,-78 58,-58 58,58 38,78 -38,78 -58,58 -58,-58"
              fill={facetC}
              stroke={facetDeep}
              strokeWidth="1"
            />
            {/* Step 1 */}
            <polygon points="-38,-78 38,-78 30,-64 -30,-64" fill={facetD} />
            <polygon points="38,-78 58,-58 46,-50 30,-64" fill={facetA} />
            <polygon points="58,-58 58,58 46,50 46,-50" fill={facetB} />
            <polygon points="58,58 38,78 30,64 46,50" fill={facetDeep} opacity="0.28" />
            <polygon points="-38,78 38,78 30,64 -30,64" fill={facetA} />
            <polygon points="-58,58 -38,78 -30,64 -46,50" fill={facetD} />
            <polygon points="-58,-58 -58,58 -46,50 -46,-50" fill={facetC} />
            <polygon points="-38,-78 -58,-58 -46,-50 -30,-64" fill={facetB} />
            {/* Step 2 hall of mirrors */}
            <polygon
              points="-30,-64 30,-64 46,-50 46,50 30,64 -30,64 -46,50 -46,-50"
              fill={facetA}
              stroke={facetDeep}
              strokeWidth="0.6"
            />
            <polygon points="-30,-64 30,-64 22,-48 -22,-48" fill={facetB} />
            <polygon points="-46,-50 -46,50 -32,40 -32,-40" fill={facetD} opacity="0.9" />
            <polygon points="46,-50 46,50 32,40 32,-40" fill={facetC} opacity="0.88" />
            <polygon points="-30,64 30,64 22,48 -22,48" fill={facetD} />
            {/* Crisp emerald table */}
            <polygon
              points="-22,-48 22,-48 32,-40 32,40 22,48 -22,48 -32,40 -32,-40"
              fill={facetD}
              stroke={facetDeep}
              strokeWidth="0.65"
              opacity="0.86"
            />
            <rect
              x="-20"
              y="-36"
              width="40"
              height="72"
              fill={facetB}
              opacity="0.16"
            />
            <line x1="-18" y1="-42" x2="26" y2="28" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.68" />
          </g>
        )}

        {/* Dynamic pointer-reactive specular glint */}
        <g
          transform={`translate(${-16 + glintShiftX * 0.75}, ${-24 + glintShiftY * 0.65})`}
          filter="url(#starSparkle)"
          opacity={0.78 + fireWarmth * 0.2}
        >
          <path
            d="M 0 -16 L 1.6 -1.6 L 16 0 L 1.6 1.6 L 0 16 L -1.6 1.6 L -16 0 L -1.6 -1.6 Z"
            fill="#FFFFFF"
          />
        </g>
        <g
          transform={`translate(${18 - glintShiftX * 0.4}, ${30 - glintShiftY * 0.4})`}
          opacity="0.58"
        >
          <path
            d="M 0 -8 L 0.9 -0.9 L 8 0 L 0.9 0.9 L 0 8 L -0.9 0.9 L -8 0 L -0.9 -0.9 Z"
            fill="#FFFFFF"
          />
        </g>
      </g>

      {/* Architectural hairline callout */}
      <text
        x="280"
        y="376"
        textAnchor="middle"
        fill="#1E1624"
        opacity="0.58"
        fontSize="10"
        letterSpacing="2.4"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {CUTS[cut].label.toUpperCase()} CUT · {CUTS[cut].ratio} · {carat.toFixed(2)} CT
      </text>
      <text
        x="280"
        y="404"
        textAnchor="middle"
        fill={m.engraveInk}
        opacity="0.85"
        fontSize="16"
        fontStyle="italic"
        letterSpacing="1.8"
        fontFamily="Cormorant Garamond, serif"
      >
        “{displayEngraving}”
      </text>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Main Application Component
// ---------------------------------------------------------------------------
export default function App() {
  // Live Ambient Light: 0 = Candlelight (2400K), 100 = Daylight (6200K)
  const [lightTemp, setLightTemp] = useState<number>(64);
  const lightT = lightTemp / 100;

  // Audio Engine (discreet gallery soundscape + micro-interaction feedback)
  const audioRef = useRef<GalleryAudioEngine | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Loupe Craftsmanship Stage state
  const [activeSpecimenId, setActiveSpecimenId] = useState<'solitaire' | 'pendant'>('solitaire');
  const [showAnnotations, setShowAnnotations] = useState<boolean>(true);
  const [activeAnnotationId, setActiveAnnotationId] = useState<string | null>(null);
  const [loupeState, setLoupeState] = useState<{
    active: boolean;
    xPct: number;
    yPct: number;
    xPx: number;
    yPx: number;
  }>({ active: false, xPct: 58, yPct: 48, xPx: 260, yPx: 220 });
  const stageRef = useRef<HTMLDivElement>(null);

  // Lookbook & Velvet Drawer state
  const [selectedPiece, setSelectedPiece] = useState<CollectionPiece | null>(null);
  const [drawerImageView, setDrawerImageView] = useState<'studio' | 'editorial'>('studio');
  const [selectedSize, setSelectedSize] = useState<string>('');

  // Private Collection Wishlist (persisted in localStorage)
  const [savedItems, setSavedItems] = useState<SavedCollectionItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as SavedCollectionItem[];
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [collectionTab, setCollectionTab] = useState<'saved' | 'appointment'>('saved');

  // Bespoke Ring Configurator state
  const [metal, setMetal] = useState<MetalKey>('champagne');
  const [cut, setCut] = useState<CutKey>('pear');
  const [carat, setCarat] = useState<number>(2.5);
  const [engraving, setEngraving] = useState<string>('Pour Toujours');
  const [ringView, setRingView] = useState<ViewMode>('crown');
  const [ringTilt, setRingTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Simulated Private Appointment Booking Form state (shared by drawer & direct CTA)
  const [bookingCity, setBookingCity] = useState<'Paris' | 'Antwerp' | 'London'>('Paris');
  const [bookingDate, setBookingDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 5);
    return d.toISOString().split('T')[0];
  });
  const [bookingSlot, setBookingSlot] = useState<'Morning · 10:30' | 'Midday · 14:00' | 'Candlelight · 17:30'>(
    'Candlelight · 17:30'
  );
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingNote, setBookingNote] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  // Footer Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  // Initialize / dispose Web Audio engine
  useEffect(() => {
    audioRef.current = new GalleryAudioEngine();
    return () => {
      audioRef.current?.dispose();
      audioRef.current = null;
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Modulate ambient soundscape warmth softly with the Ambient Light Slider
  useEffect(() => {
    audioRef.current?.setLightTone(lightT);
  }, [lightT]);

  // Persist Private Collection to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems));
    } catch {
      // ignore storage quota errors
    }
  }, [savedItems]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3200);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      audioRef.current?.setEnabled(next, lightT);
      return next;
    });
  }, [lightT]);

  const activeSpecimen = useMemo(
    () => SPECIMENS.find((s) => s.id === activeSpecimenId) ?? SPECIMENS[0],
    [activeSpecimenId]
  );

  // Live Ambient Light Theme Calculations
  const lighting = useMemo(() => {
    const kelvin = Math.round(lerp(2400, 6200, lightT));
    const canvas = lerpHex('#F2E7D8', '#FCFAF7', lightT);
    const surface = lerpHex('#EADCCC', '#F2EEF7', lightT);
    const lilacAccent = lerpHex('#DFD1DF', '#E6DFF0', lightT);
    const ink = lerpHex('#1C1219', '#21192A', lightT);
    const mutedInk = lerpHex('#5B463F', '#5E5368', lightT);
    const gold = lerpHex('#B48638', '#C5A059', lightT);
    const hairline = `rgba(${Math.round(lerp(180, 197, lightT))}, ${Math.round(
      lerp(134, 160, lightT)
    )}, ${Math.round(lerp(56, 89, lightT))}, ${lerp(0.55, 0.42, lightT).toFixed(2)})`;
    const shadowX = Math.round(lerp(-14, 10, lightT));
    const shadowY = Math.round(lerp(28, 18, lightT));
    const shadowBlur = Math.round(lerp(58, 38, lightT));
    const shadowColor = `rgba(${Math.round(lerp(42, 30, lightT))}, ${Math.round(
      lerp(22, 22, lightT)
    )}, ${Math.round(lerp(18, 38, lightT))}, ${lerp(0.24, 0.12, lightT).toFixed(2)})`;
    const imgFilter = `sepia(${(lerp(0.18, 0.0, lightT)).toFixed(3)}) saturate(${lerp(
      1.12,
      0.96,
      lightT
    ).toFixed(2)}) brightness(${lerp(0.95, 1.03, lightT).toFixed(2)}) contrast(${lerp(
      1.05,
      1.0,
      lightT
    ).toFixed(2)})`;
    const specularOverlay = `radial-gradient(circle at ${lerp(24, 72, lightT)}% ${lerp(
      32,
      18,
      lightT
    )}%, rgba(${Math.round(lerp(255, 240, lightT))}, ${Math.round(
      lerp(205, 236, lightT)
    )}, ${Math.round(lerp(130, 255, lightT))}, ${lerp(0.28, 0.16, lightT).toFixed(
      2
    )}) 0%, transparent 62%)`;
    const modeLabel =
      lightTemp < 30 ? 'Candlelight' : lightTemp > 70 ? 'Daylight' : 'Atelier Dusk';

    return {
      kelvin,
      canvas,
      surface,
      lilacAccent,
      ink,
      mutedInk,
      gold,
      hairline,
      shadow: `${shadowX}px ${shadowY}px ${shadowBlur}px ${shadowColor}`,
      imgFilter,
      specularOverlay,
      modeLabel,
    };
  }, [lightT, lightTemp]);

  // Dynamic Configurator Estimate
  const estimatedValue = useMemo(() => {
    const base = CUTS[cut].basePrice;
    const caratMultiplier = Math.pow(carat / 2.0, 1.48);
    return Math.round((base * caratMultiplier * METALS[metal].priceMultiplier) / 100) * 100;
  }, [cut, carat, metal]);

  const savedCollectionTotal = useMemo(
    () => savedItems.reduce((sum, item) => sum + item.price, 0),
    [savedItems]
  );

  const isPieceSaved = useCallback(
    (pieceId: string) => savedItems.some((item) => item.kind === 'piece' && item.pieceId === pieceId),
    [savedItems]
  );

  const currentBespokeKey = `bespoke-${metal}-${cut}-${carat.toFixed(2)}-${engraving.trim().toLowerCase()}`;
  const isCurrentBespokeSaved = useMemo(
    () => savedItems.some((item) => item.key === currentBespokeKey),
    [savedItems, currentBespokeKey]
  );

  // Scroll listener for subtle header frost
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keyboard Escape handler & scroll lock for Drawers
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedPiece) {
          setSelectedPiece(null);
          audioRef.current?.velvetSlide(false);
        }
        if (collectionOpen) {
          setCollectionOpen(false);
          audioRef.current?.velvetSlide(false);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    if (selectedPiece || collectionOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedPiece, collectionOpen]);

  // Open Velvet Drawer for a Lookbook piece
  const openPieceDrawer = useCallback((piece: CollectionPiece) => {
    setCollectionOpen(false);
    setSelectedPiece(piece);
    setDrawerImageView('studio');
    setSelectedSize(piece.sizes[Math.min(1, piece.sizes.length - 1)] || piece.sizes[0]);
    audioRef.current?.velvetSlide(true);
  }, []);

  // Open Private Collection drawer
  const openCollectionDrawer = useCallback((tab: 'saved' | 'appointment' = 'saved') => {
    setSelectedPiece(null);
    setCollectionTab(tab);
    setBookingRef(null);
    setCollectionOpen(true);
    audioRef.current?.velvetSlide(true);
  }, []);

  const closeCollectionDrawer = useCallback(() => {
    setCollectionOpen(false);
    audioRef.current?.velvetSlide(false);
  }, []);

  // Save / remove Lookbook piece
  const toggleSaveLookbookPiece = useCallback(
    (piece: CollectionPiece, sizeOverride?: string) => {
      const existing = savedItems.find(
        (item) => item.kind === 'piece' && item.pieceId === piece.id
      );
      if (existing) {
        setSavedItems((prev) => prev.filter((item) => item.key !== existing.key));
        audioRef.current?.tick();
        showToast(`Removed ${piece.title}`);
        return;
      }
      const next: SavedLookbookItem = {
        kind: 'piece',
        key: `piece-${piece.id}`,
        pieceId: piece.id,
        title: piece.title,
        plate: piece.plate,
        image: piece.studioImage,
        material: piece.material,
        carat: piece.carat,
        size: sizeOverride || piece.sizes[Math.min(1, piece.sizes.length - 1)] || piece.sizes[0],
        price: piece.price,
        savedAt: Date.now(),
      };
      setSavedItems((prev) => [next, ...prev]);
      audioRef.current?.saveChime();
      showToast(`Saved ${piece.title} to Private Collection`);
    },
    [savedItems, showToast]
  );

  // Save current Bespoke Ring configuration
  const saveCurrentBespoke = useCallback(() => {
    if (isCurrentBespokeSaved) {
      openCollectionDrawer('saved');
      return;
    }
    const next: SavedBespokeItem = {
      kind: 'bespoke',
      key: currentBespokeKey,
      metal,
      cut,
      carat,
      engraving: engraving.trim(),
      price: estimatedValue,
      savedAt: Date.now(),
    };
    setSavedItems((prev) => [next, ...prev]);
    audioRef.current?.saveChime();
    showToast(`Saved ${CUTS[cut].label} ${carat.toFixed(2)} ct study`);
  }, [
    isCurrentBespokeSaved,
    currentBespokeKey,
    metal,
    cut,
    carat,
    engraving,
    estimatedValue,
    openCollectionDrawer,
    showToast,
  ]);

  // Remove item from Private Collection
  const removeSavedItem = useCallback((key: string) => {
    setSavedItems((prev) => prev.filter((item) => item.key !== key));
    audioRef.current?.tick();
  }, []);

  // Load saved bespoke ring back into the live configurator
  const loadBespokeStudy = useCallback((item: SavedBespokeItem) => {
    setMetal(item.metal);
    setCut(item.cut);
    setCarat(item.carat);
    setEngraving(item.engraving);
    setCollectionOpen(false);
    audioRef.current?.velvetSlide(false);
    document.getElementById('bespoke')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Loupe pointer tracking
  const updateLoupePosition = useCallback(
    (clientX: number, clientY: number) => {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return;
      const rawX = clientX - rect.left;
      const rawY = clientY - rect.top;
      const clampedX = Math.max(0, Math.min(rect.width, rawX));
      const clampedY = Math.max(0, Math.min(rect.height, rawY));
      const xPct = (clampedX / rect.width) * 100;
      const yPct = (clampedY / rect.height) * 100;

      setLoupeState({
        active: true,
        xPct,
        yPct,
        xPx: clampedX,
        yPx: clampedY,
      });

      let nearestId: string | null = null;
      let nearestDist = 18;
      for (const ann of activeSpecimen.annotations) {
        const d = Math.hypot(ann.targetX - xPct, ann.targetY - yPct);
        if (d < nearestDist) {
          nearestDist = d;
          nearestId = ann.id;
        }
      }
      setActiveAnnotationId(nearestId);
    },
    [activeSpecimen.annotations]
  );

  // Focus loupe smoothly onto a specific annotation from the spec ledger
  const focusAnnotation = useCallback((ann: LoupeAnnotation) => {
    const rect = stageRef.current?.getBoundingClientRect();
    setActiveAnnotationId(ann.id);
    setShowAnnotations(true);
    audioRef.current?.tick();
    if (rect) {
      setLoupeState({
        active: true,
        xPct: ann.targetX,
        yPct: ann.targetY,
        xPx: (ann.targetX / 100) * rect.width,
        yPx: (ann.targetY / 100) * rect.height,
      });
    }
  }, []);

  // Open Appointment booking directly (pre-attaching current context note if given)
  const openSalon = useCallback(
    (contextNote?: string) => {
      setSelectedPiece(null);
      if (contextNote) {
        setBookingNote(contextNote);
      }
      setBookingRef(null);
      setCollectionTab('appointment');
      setCollectionOpen(true);
      audioRef.current?.velvetSlide(true);
    },
    []
  );

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingEmail.trim()) return;
    const code = Math.floor(1000 + Math.random() * 9000);
    setBookingRef(`AC-2026-${code}`);
    audioRef.current?.confirmChord();
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterJoined(true);
    setNewsletterEmail('');
    audioRef.current?.saveChime();
  };

  const handleRingPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setRingTilt({ x, y });
  };

  return (
    <div
      className="min-h-screen relative transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{
        backgroundColor: lighting.canvas,
        color: lighting.ink,
      }}
    >
      {/* Magnetic Custom Cursor (Desktop fine-pointer) */}
      <MagneticCursor />

      {/* Subtle atmospheric ambient tint wash across entire canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700"
        style={{
          backgroundImage: lighting.specularOverlay,
          opacity: 0.72,
        }}
      />

      {/* ================================================================= */}
      {/* TOP BAR CONTRACT: Single-row 3-zone header                        */}
      {/* ================================================================= */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? 'backdrop-blur-md border-b' : 'border-b border-transparent'
        }`}
        style={{
          backgroundColor: scrolled
            ? lightT > 0.5
              ? 'rgba(250, 247, 242, 0.78)'
              : 'rgba(242, 231, 216, 0.82)'
            : 'transparent',
          borderColor: scrolled ? lighting.hairline : 'transparent',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand wordmark */}
          <a
            href="#atelier"
            className="font-serif text-2xl md:text-[26px] tracking-[0.04em] font-normal whitespace-nowrap shrink-0"
            style={{ color: lighting.ink }}
            data-cursor="HOME"
          >
            Aurelia &amp; Co.
          </a>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.22em] font-medium"
          >
            {[
              { href: '#atelier', label: 'Atelier' },
              { href: '#loupe', label: 'Loupe' },
              { href: '#collection', label: 'Collection' },
              { href: '#bespoke', label: 'Bespoke' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 opacity-80 hover:opacity-100 transition-opacity group"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="block absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ backgroundColor: lighting.gold }}
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action opening the Private Collection wishlist drawer */}
          <button
            type="button"
            onClick={() => openCollectionDrawer('saved')}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 text-[10px] uppercase tracking-[0.24em] font-medium whitespace-nowrap shrink-0 border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1E1624] hover:text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            style={{ borderColor: lighting.gold, color: lighting.ink }}
            data-cursor="OPEN"
          >
            <Bookmark className="w-3.5 h-3.5" strokeWidth={1.25} fill={savedItems.length > 0 ? 'currentColor' : 'none'} />
            <span>Private Collection</span>
            {savedItems.length > 0 && (
              <span className="tabular-nums opacity-75">· {savedItems.length}</span>
            )}
          </button>
        </div>
      </header>

      <main className="relative z-10">
        {/* ================================================================= */}
        {/* 1. EDITORIAL HERO — Asymmetric split overlapping arched portrait  */}
        {/* ================================================================= */}
        <section
          id="atelier"
          className="relative max-w-[1440px] mx-auto px-6 md:px-12 pt-28 md:pt-32 pb-20 md:pb-32 overflow-x-clip"
        >
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-center">
            {/* Left / Overlapping Editorial Typography Column */}
            <div className="lg:col-span-7 relative z-20 lg:pr-8 pt-4 lg:pt-10 order-2 lg:order-1">
              <div
                className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] mb-7"
                style={{ color: lighting.mutedInk }}
              >
                <span>Paris · Place Vendôme</span>
                <span aria-hidden="true">·</span>
                <span>High Jewellery Edition</span>
              </div>

              {/* Oversized serif headline purposefully overlapping the arched frame on desktop */}
              <h1
                className="font-serif font-light text-[clamp(3.3rem,7.2vw,6.8rem)] leading-[0.94] tracking-[-0.03em] lg:w-[118%] [text-wrap:balance]"
                style={{
                  color: lighting.ink,
                  textShadow:
                    lightT < 0.45
                      ? '0 2px 24px rgba(242, 231, 216, 0.55)'
                      : '0 2px 20px rgba(252, 250, 247, 0.65)',
                }}
              >
                Sculpted Light,
                <br />
                <span className="italic font-light lg:pl-20 block">Worn Forever</span>
              </h1>

              <p
                className="mt-9 max-w-[44ch] text-[15px] leading-[1.7] font-light"
                style={{ color: lighting.mutedInk }}
              >
                Architectural forms wrought in brushed 18k champagne gold and
                rare rose lilac alloys. Every stone is cut to hold warmth at
                dusk and serene clarity at dawn.
              </p>

              {/* Editorial actions */}
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.24em] font-medium pb-1.5 border-b transition-colors whitespace-nowrap shrink-0"
                  style={{ borderColor: lighting.gold, color: lighting.ink }}
                  data-cursor="EXPLORE"
                >
                  Explore the Collection
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                </a>
                <a
                  href="#loupe"
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] opacity-75 hover:opacity-100 transition-opacity whitespace-nowrap shrink-0"
                  data-cursor="INSPECT"
                >
                  Open Loupe Study
                </a>
              </div>

              {/* Floating Interactive Ambient Light Slider */}
              <div
                className="mt-14 md:mt-16 max-w-md pt-6 border-t"
                style={{ borderColor: lighting.hairline }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-[10px] uppercase tracking-[0.26em] font-medium"
                    style={{ color: lighting.mutedInk }}
                  >
                    Ambient Light Study
                  </span>
                  <span
                    className="text-[11px] tracking-[0.12em] tabular-nums"
                    style={{ color: lighting.ink }}
                  >
                    {lighting.modeLabel} · {lighting.kelvin} K
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setLightTemp(8);
                      audioRef.current?.tick();
                    }}
                    className={`flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] transition-opacity whitespace-nowrap shrink-0 ${
                      lightTemp < 35 ? 'opacity-100 font-medium' : 'opacity-55 hover:opacity-85'
                    }`}
                    aria-label="Set Candlelight ambience"
                  >
                    <Flame className="w-3.5 h-3.5" strokeWidth={1.25} />
                    Candlelight
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={lightTemp}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setLightTemp(val);
                      audioRef.current?.sliderTick(val / 100);
                    }}
                    aria-label="Ambient light temperature from candlelight to daylight"
                    className="aurelia-slider flex-1 h-6"
                    data-cursor="DRAG"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setLightTemp(94);
                      audioRef.current?.tick();
                    }}
                    className={`flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] transition-opacity whitespace-nowrap shrink-0 ${
                      lightTemp > 65 ? 'opacity-100 font-medium' : 'opacity-55 hover:opacity-85'
                    }`}
                    aria-label="Set Daylight ambience"
                  >
                    Daylight
                    <Sun className="w-3.5 h-3.5" strokeWidth={1.25} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right / Tall Arched-Frame Editorial Portrait */}
            <div className="lg:col-span-5 relative z-10 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[480px]">
                {/* Offset hairline champagne echo arch */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-t-[999px] border translate-x-3 translate-y-3 md:translate-x-5 md:translate-y-5 pointer-events-none transition-colors duration-500"
                  style={{ borderColor: lighting.hairline }}
                />

                {/* Arched portrait container */}
                <div
                  className="relative rounded-t-[999px] overflow-hidden aspect-[3/4] transition-shadow duration-700"
                  style={{
                    boxShadow: lighting.shadow,
                    backgroundColor: lighting.surface,
                  }}
                  data-cursor="INSPECT"
                  onClick={() => openPieceDrawer(COLLECTION[1])}
                >
                  <EditorialImage
                    src={IMAGES.heroPortrait}
                    alt="Editorial portrait wearing Aurelia & Co. sculpted champagne gold collar with pear diamond drop"
                    className="w-full h-full object-cover object-top transition-all duration-700 hover:scale-[1.03]"
                    style={{ filter: lighting.imgFilter }}
                  />

                  {/* Dynamic ambient specular glaze over photography */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none transition-all duration-500"
                    style={{ backgroundImage: lighting.specularOverlay }}
                  />

                  {/* Delicate bottom caption scrim */}
                  <div className="absolute inset-x-0 bottom-0 pt-16 pb-6 px-7 bg-gradient-to-t from-[#1E1624]/65 via-[#1E1624]/20 to-transparent flex items-end justify-between text-[#FAF7F2]">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.26em] opacity-80">
                        Featured Piece
                      </p>
                      <p className="font-serif italic text-xl leading-tight mt-0.5">
                        L’Aurore Collar &amp; Drop
                      </p>
                    </div>
                    <span className="text-[11px] tabular-nums tracking-[0.1em] opacity-90">
                      3.15 ct
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle editorial hairline divider */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="h-[1px]" style={{ backgroundColor: lighting.hairline }} />
        </div>

        {/* ================================================================= */}
        {/* 2. INTERACTIVE "LOUPE" CRAFTSMANSHIP SHOWCASE                     */}
        {/* ================================================================= */}
        <section
          id="loupe"
          className="relative max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-36"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-18">
            <div>
              <p
                className="text-[10px] uppercase tracking-[0.28em] mb-4"
                style={{ color: lighting.mutedInk }}
              >
                01. The Master Loupe
              </p>
              <h2 className="font-serif font-light text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[1.02] tracking-[-0.02em] [text-wrap:balance]">
                Inspected at <span className="italic">Three Times</span> Life
              </h2>
            </div>

            {/* Specimen selector + annotation toggle */}
            <div className="flex flex-wrap items-center gap-6">
              <div
                className="flex items-center border-b"
                style={{ borderColor: lighting.hairline }}
              >
                {SPECIMENS.map((spec) => {
                  const isActive = spec.id === activeSpecimenId;
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => {
                        setActiveSpecimenId(spec.id);
                        setActiveAnnotationId(null);
                        setLoupeState((prev) => ({ ...prev, active: false }));
                        audioRef.current?.tick();
                      }}
                      className={`px-4 py-2.5 text-[10px] uppercase tracking-[0.24em] whitespace-nowrap shrink-0 transition-all border-b -mb-[1px] ${
                        isActive ? 'opacity-100 font-medium' : 'opacity-55 hover:opacity-85'
                      }`}
                      style={{
                        borderColor: isActive ? lighting.gold : 'transparent',
                        color: lighting.ink,
                      }}
                    >
                      {spec.id === 'solitaire' ? 'Solitaire Ring' : 'Teardrop Pendant'}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAnnotations((v) => !v);
                  audioRef.current?.tick();
                }}
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] px-4 py-2 border transition-colors whitespace-nowrap shrink-0"
                style={{
                  borderColor: showAnnotations ? lighting.gold : lighting.hairline,
                  backgroundColor: showAnnotations ? lighting.lilacAccent : 'transparent',
                  color: lighting.ink,
                }}
              >
                <Eye className="w-3.5 h-3.5" strokeWidth={1.25} />
                {showAnnotations ? 'Hide Annotations' : 'Show Annotations'}
              </button>
            </div>
          </div>

          {/* Asymmetric 60/40 Interactive Specimen Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Macro Stage with 3x Optical Magnifying Loupe & Animated SVG Annotations */}
            <div className="lg:col-span-7">
              <div
                ref={stageRef}
                onMouseMove={(e) => updateLoupePosition(e.clientX, e.clientY)}
                onMouseEnter={(e) => updateLoupePosition(e.clientX, e.clientY)}
                onMouseLeave={() => setLoupeState((prev) => ({ ...prev, active: false }))}
                onTouchMove={(e) => {
                  const touch = e.touches[0];
                  if (touch) updateLoupePosition(touch.clientX, touch.clientY);
                }}
                onTouchEnd={() => setLoupeState((prev) => ({ ...prev, active: false }))}
                className="relative aspect-square w-full overflow-hidden border select-none touch-none transition-shadow duration-700"
                style={{
                  borderColor: lighting.hairline,
                  boxShadow: lighting.shadow,
                  backgroundColor: lighting.surface,
                }}
                data-cursor="INSPECT"
              >
                {/* Base macro photograph */}
                <EditorialImage
                  src={activeSpecimen.image}
                  alt={activeSpecimen.title}
                  className="w-full h-full object-cover transition-all duration-500"
                  style={{ filter: lighting.imgFilter }}
                />

                {/* Ambient specular sheen overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{ backgroundImage: lighting.specularOverlay, opacity: 0.45 }}
                />

                {/* Precision framing hairlines in the 4 corners */}
                {[
                  'top-4 left-4 border-t border-l',
                  'top-4 right-4 border-t border-r',
                  'bottom-4 left-4 border-b border-l',
                  'bottom-4 right-4 border-b border-r',
                ].map((pos, idx) => (
                  <span
                    key={idx}
                    aria-hidden="true"
                    className={`absolute w-5 h-5 pointer-events-none ${pos}`}
                    style={{ borderColor: lighting.gold }}
                  />
                ))}

                {/* Animated Hairline SVG Annotations */}
                {showAnnotations && (
                  <svg
                    key={activeSpecimen.id}
                    viewBox="0 0 100 100"
                    className="absolute inset-0 w-full h-full pointer-events-none z-10"
                    aria-hidden="true"
                  >
                    {activeSpecimen.annotations.map((ann) => {
                      const highlighted = activeAnnotationId === ann.id;
                      const midX =
                        ann.align === 'left'
                          ? Math.min(ann.targetX - 6, ann.labelX + 16)
                          : Math.max(ann.targetX + 6, ann.labelX - 16);
                      const d = `M ${ann.targetX} ${ann.targetY} L ${midX} ${ann.labelY} L ${ann.labelX} ${ann.labelY}`;

                      return (
                        <g key={ann.id} opacity={highlighted || !activeAnnotationId ? 0.96 : 0.45}>
                          <path
                            d={d}
                            fill="none"
                            stroke={highlighted ? '#1E1624' : '#C5A059'}
                            strokeWidth={highlighted ? 0.42 : 0.28}
                            className="animate-draw-hairline transition-colors duration-300"
                          />
                          <circle
                            cx={ann.targetX}
                            cy={ann.targetY}
                            r={highlighted ? 1.8 : 1.1}
                            fill={highlighted ? '#C5A059' : '#FAF7F2'}
                            stroke="#1E1624"
                            strokeWidth="0.28"
                            className="transition-all duration-300"
                          />
                          <text
                            x={ann.labelX}
                            y={ann.labelY - 1.6}
                            textAnchor={ann.align === 'left' ? 'start' : 'end'}
                            fill="#1E1624"
                            fontSize="2.2"
                            letterSpacing="0.26"
                            fontFamily="Plus Jakarta Sans, sans-serif"
                            fontWeight={highlighted ? '600' : '500'}
                          >
                            {ann.label.toUpperCase()}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                )}

                {/* Jeweller's 3x Magnifying Loupe Lens */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute z-20 rounded-full overflow-hidden transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    width: 224,
                    height: 224,
                    opacity: loupeState.active ? 1 : 0,
                    left: 0,
                    top: 0,
                    transform: `translate3d(${loupeState.xPx - 112}px, ${loupeState.yPx - 112}px, 0) scale(${
                      loupeState.active ? 1 : 0.85
                    })`,
                    backgroundImage: `url(${activeSpecimen.image})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '300% 300%',
                    backgroundPosition: `${loupeState.xPct}% ${loupeState.yPct}%`,
                    filter: `${lighting.imgFilter} contrast(1.06)`,
                    boxShadow:
                      '0 22px 48px rgba(30, 22, 36, 0.34), inset 0 0 0 1px rgba(197, 160, 89, 0.85), inset 0 0 28px rgba(30, 22, 36, 0.16)',
                    border: '1.5px solid #C5A059',
                  }}
                >
                  {/* Subtle optical glass refraction rim & center hairline reticle */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/25 via-transparent to-[#E6DFF0]/20" />
                  <div className="absolute inset-2 rounded-full border border-[#FAF7F2]/45" />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-[1px] bg-[#FAF7F2]/75" />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-[1px] bg-[#FAF7F2]/75" />
                  <div className="absolute bottom-3 inset-x-0 text-center">
                    <span className="px-2.5 py-0.5 text-[8px] uppercase tracking-[0.26em] bg-[#1E1624]/65 backdrop-blur-sm text-[#FAF7F2] tabular-nums">
                      3.0× Optical
                    </span>
                  </div>
                </div>

                {/* Quiet instruction caption */}
                <div
                  className={`absolute bottom-5 left-1/2 -translate-x-1/2 pointer-events-none transition-opacity duration-300 ${
                    loupeState.active ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <span className="px-4 py-1.5 text-[9px] uppercase tracking-[0.28em] bg-[#FAF7F2]/80 backdrop-blur-sm border border-[#C5A059]/45 text-[#1E1624] whitespace-nowrap">
                    Move cursor to engage 3× loupe
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Specimen Story, Specification Ledger & Interactive Callouts */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p
                className="text-[10px] uppercase tracking-[0.28em] mb-3"
                style={{ color: lighting.mutedInk }}
              >
                {activeSpecimen.index} · {activeSpecimen.carat}
              </p>
              <h3 className="font-serif text-[clamp(2rem,3vw,2.75rem)] leading-[1.06] font-light">
                {activeSpecimen.title}
              </h3>
              <p
                className="font-serif italic text-lg mt-1.5 mb-6"
                style={{ color: lighting.mutedInk }}
              >
                {activeSpecimen.subtitle}
              </p>
              <p
                className="text-[14.5px] leading-[1.75] font-light mb-9 max-w-[46ch]"
                style={{ color: lighting.mutedInk }}
              >
                {activeSpecimen.story}
              </p>

              {/* Hairline specification ledger */}
              <div className="border-t" style={{ borderColor: lighting.hairline }}>
                {activeSpecimen.specs.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 py-3.5 border-b text-[12px]"
                    style={{ borderColor: lighting.hairline }}
                  >
                    <span
                      className="uppercase tracking-[0.2em] text-[10px]"
                      style={{ color: lighting.mutedInk }}
                    >
                      {row.label}
                    </span>
                    <span className="text-right font-normal tabular-nums">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Interactive Focus Callout Selector */}
              <div className="mt-9">
                <p
                  className="text-[10px] uppercase tracking-[0.26em] mb-4"
                  style={{ color: lighting.mutedInk }}
                >
                  Inspect Craftsmanship Point
                </p>
                <div className="space-y-2.5">
                  {activeSpecimen.annotations.map((ann) => {
                    const active = activeAnnotationId === ann.id;
                    return (
                      <button
                        key={ann.id}
                        type="button"
                        onClick={() => focusAnnotation(ann)}
                        className="w-full text-left py-2.5 px-3.5 border transition-all duration-300"
                        style={{
                          borderColor: active ? lighting.gold : 'transparent',
                          backgroundColor: active ? lighting.surface : 'transparent',
                        }}
                        data-cursor="INSPECT"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[11px] uppercase tracking-[0.2em] font-medium">
                            {ann.label}
                          </span>
                          <ArrowUpRight
                            className={`w-3.5 h-3.5 transition-opacity ${
                              active ? 'opacity-100' : 'opacity-40'
                            }`}
                            strokeWidth={1.25}
                          />
                        </div>
                        <p
                          className="text-[12.5px] leading-[1.55] font-light mt-1"
                          style={{ color: lighting.mutedInk }}
                        >
                          {ann.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle editorial hairline divider */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="h-[1px]" style={{ backgroundColor: lighting.hairline }} />
        </div>

        {/* ================================================================= */}
        {/* 3. ASYMMETRIC COLLECTION LOOKBOOK (Staggered Vertical Columns)    */}
        {/* ================================================================= */}
        <section
          id="collection"
          className="relative max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-36"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-24">
            <div className="lg:col-span-7">
              <p
                className="text-[10px] uppercase tracking-[0.28em] mb-4"
                style={{ color: lighting.mutedInk }}
              >
                02. The Lookbook · Autumn / Winter
              </p>
              <h2 className="font-serif font-light text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] tracking-[-0.025em] [text-wrap:balance]">
                Asymmetric <span className="italic">Studies in Gold</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p
                className="text-[14px] leading-[1.7] font-light lg:ml-auto max-w-[38ch]"
                style={{ color: lighting.mutedInk }}
              >
                Hover each plate to shift from studio macro to editorial study.
                Select any piece to open the velvet salon drawer.
              </p>
            </div>
          </div>

          {/* Staggered asymmetric 2-column magazine layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-20 items-start">
            {COLLECTION.map((piece) => {
              const isSaved = isPieceSaved(piece.id);
              return (
                <article
                  key={piece.id}
                  className={`group cursor-pointer ${piece.offsetClass}`}
                  onClick={() => openPieceDrawer(piece)}
                  data-cursor="INSPECT"
                >
                  {/* Plate header */}
                  <div className="flex items-baseline justify-between mb-3.5 text-[10px] uppercase tracking-[0.24em]">
                    <span style={{ color: lighting.mutedInk }}>
                      {piece.plate} · {piece.collection}
                    </span>
                    <span style={{ color: lighting.mutedInk }} className="tabular-nums">
                      {piece.year}
                    </span>
                  </div>

                  {/* Crossfading Editorial Frame */}
                  <div
                    className={`relative w-full ${piece.aspectClass} overflow-hidden transition-shadow duration-700`}
                    style={{
                      backgroundColor: lighting.surface,
                      boxShadow: lighting.shadow,
                    }}
                  >
                    {/* Studio Macro Image */}
                    <EditorialImage
                      src={piece.studioImage}
                      alt={`${piece.title} studio macro`}
                      className="w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-hover:scale-[1.04]"
                      style={{ filter: lighting.imgFilter }}
                    />

                    {/* On-Body / Editorial Crossfade Image */}
                    <EditorialImage
                      src={piece.editorialImage}
                      alt={`${piece.title} editorial view`}
                      className={`absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 ${
                        piece.editorialZoomClass || 'scale-[1.02] group-hover:scale-100 object-center'
                      }`}
                      style={{
                        filter: piece.editorialFilter || lighting.imgFilter,
                      }}
                    />

                    {/* Subtle specular light wash */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none opacity-40"
                      style={{ backgroundImage: lighting.specularOverlay }}
                    />

                    {/* Subtle frame hover indicator & direct Wishlist Heart toggle */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <div className="relative pointer-events-none">
                        <span className="px-3 py-1 text-[9px] uppercase tracking-[0.24em] bg-[#FAF7F2]/80 backdrop-blur-sm text-[#1E1624] transition-opacity duration-300 group-hover:opacity-0 block">
                          Studio Plate
                        </span>
                        <span className="absolute top-0 left-0 px-3 py-1 text-[9px] uppercase tracking-[0.24em] bg-[#1E1624]/75 backdrop-blur-sm text-[#FAF7F2] opacity-0 transition-opacity duration-300 group-hover:opacity-100 whitespace-nowrap">
                          Editorial Study
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label={isSaved ? `Remove ${piece.title} from Private Collection` : `Save ${piece.title} to Private Collection`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSaveLookbookPiece(piece);
                        }}
                        className={`p-2.5 border backdrop-blur-sm transition-all duration-300 ${
                          isSaved
                            ? 'bg-[#1E1624]/85 border-[#C5A059] text-[#C5A059]'
                            : 'bg-[#FAF7F2]/80 border-[#C5A059]/35 text-[#1E1624] hover:border-[#C5A059]'
                        }`}
                        data-cursor={isSaved ? 'SAVED' : 'SAVE'}
                      >
                        <Heart
                          className="w-3.5 h-3.5"
                          strokeWidth={1.35}
                          fill={isSaved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Clean unboxed editorial caption */}
                  <div
                    className="pt-5 pb-4 border-b flex items-baseline justify-between gap-6"
                    style={{ borderColor: lighting.hairline }}
                  >
                    <div>
                      <h3 className="font-serif text-[26px] md:text-[30px] leading-tight font-light group-hover:italic transition-all">
                        {piece.title}
                      </h3>
                      <p
                        className="text-[11px] uppercase tracking-[0.2em] mt-1.5"
                        style={{ color: lighting.mutedInk }}
                      >
                        {piece.material} · {piece.carat}
                      </p>
                    </div>
                    <span className="text-[14px] tabular-nums whitespace-nowrap shrink-0">
                      {formatUsd(piece.price)}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Subtle editorial hairline divider */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="h-[1px]" style={{ backgroundColor: lighting.hairline }} />
        </div>

        {/* ================================================================= */}
        {/* 4. BESPOKE RING CONFIGURATOR PREVIEW (Live SVG + Engraving)       */}
        {/* ================================================================= */}
        <section
          id="bespoke"
          className="relative max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-36"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left / Live Studio SVG Preview Stage */}
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between mb-6 gap-4">
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.28em] mb-2"
                    style={{ color: lighting.mutedInk }}
                  >
                    03. Bespoke Atelier Bench
                  </p>
                  <h2 className="font-serif font-light text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02] tracking-[-0.02em]">
                    Compose Your <span className="italic">Solitaire</span>
                  </h2>
                </div>

                {/* Crown / Profile switch */}
                <div
                  className="flex items-center border-b shrink-0"
                  style={{ borderColor: lighting.hairline }}
                >
                  {(['crown', 'profile'] as ViewMode[]).map((v) => {
                    const active = ringView === v;
                    return (
                      <button
                        key={v}
                        type="button"
                        onClick={() => {
                          setRingView(v);
                          audioRef.current?.tick();
                        }}
                        className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] border-b -mb-[1px] transition-all whitespace-nowrap shrink-0 ${
                          active ? 'opacity-100 font-medium' : 'opacity-55 hover:opacity-85'
                        }`}
                        style={{
                          borderColor: active ? lighting.gold : 'transparent',
                        }}
                      >
                        {v === 'crown' ? 'Crown View' : 'Profile View'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Studio illustration plinth */}
              <div
                onMouseMove={handleRingPointerMove}
                onMouseLeave={() => setRingTilt({ x: 0, y: 0 })}
                className="relative aspect-[5/4] w-full flex items-center justify-center p-6 md:p-10 border overflow-hidden transition-all duration-700"
                style={{
                  borderColor: lighting.hairline,
                  background: `radial-gradient(circle at ${50 + ringTilt.x * 18}% ${
                    42 + ringTilt.y * 14
                  }%, ${lerpHex('#FAF0E1', '#FFFFFF', lightT)} 0%, ${lighting.surface} 62%, ${lighting.lilacAccent} 100%)`,
                  boxShadow: lighting.shadow,
                }}
                data-cursor="INSPECT"
              >
                {/* Delicate compass registration hairlines */}
                <div
                  aria-hidden="true"
                  className="absolute inset-6 border pointer-events-none opacity-45"
                  style={{ borderColor: lighting.hairline }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-9 left-9 text-[9px] uppercase tracking-[0.26em]"
                  style={{ color: lighting.mutedInk }}
                >
                  {METALS[metal].label}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-9 right-9 text-[9px] uppercase tracking-[0.26em] tabular-nums"
                  style={{ color: lighting.mutedInk }}
                >
                  {lighting.kelvin} K Study
                </span>

                <BespokeRingSVG
                  metal={metal}
                  cut={cut}
                  carat={carat}
                  engraving={engraving}
                  view={ringView}
                  lightT={lightT}
                  tilt={ringTilt}
                />

                <div
                  className="absolute bottom-9 inset-x-9 flex items-center justify-between text-[9px] uppercase tracking-[0.22em]"
                  style={{ color: lighting.mutedInk }}
                >
                  <span>{CUTS[cut].facets}</span>
                  <span>Tilt to catch specular light</span>
                </div>
              </div>
            </div>

            {/* Right / Tactile Controls Panel */}
            <div className="lg:col-span-5 space-y-9 lg:pt-20">
              {/* Metal Finish Switcher */}
              <div>
                <div className="flex items-baseline justify-between mb-3.5">
                  <span
                    className="text-[10px] uppercase tracking-[0.26em]"
                    style={{ color: lighting.mutedInk }}
                  >
                    Metal Finish
                  </span>
                  <span className="font-serif italic text-[17px]">
                    {METALS[metal].label}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {(Object.keys(METALS) as MetalKey[]).map((key) => {
                    const m = METALS[key];
                    const active = metal === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setMetal(key);
                          audioRef.current?.tick();
                        }}
                        className="group p-3.5 border text-left transition-all duration-300"
                        style={{
                          borderColor: active ? lighting.gold : lighting.hairline,
                          backgroundColor: active ? lighting.surface : 'transparent',
                        }}
                        data-cursor="SELECT"
                      >
                        <span
                          className="block w-full h-7 mb-2.5 border border-[#1E1624]/15"
                          style={{ backgroundImage: m.swatch }}
                        />
                        <span className="block text-[10px] uppercase tracking-[0.18em] whitespace-nowrap truncate">
                          {m.short}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p
                  className="text-[12px] font-light mt-2.5"
                  style={{ color: lighting.mutedInk }}
                >
                  {METALS[metal].alloyNote}
                </p>
              </div>

              {/* Stone Cut Switcher */}
              <div>
                <div className="flex items-baseline justify-between mb-3.5">
                  <span
                    className="text-[10px] uppercase tracking-[0.26em]"
                    style={{ color: lighting.mutedInk }}
                  >
                    Diamond Cut
                  </span>
                  <span className="font-serif italic text-[17px]">
                    {CUTS[cut].label} · {CUTS[cut].ratio}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {(Object.keys(CUTS) as CutKey[]).map((key) => {
                    const c = CUTS[key];
                    const active = cut === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setCut(key);
                          audioRef.current?.tick();
                        }}
                        className="py-4 px-3 border flex flex-col items-center gap-2.5 transition-all duration-300"
                        style={{
                          borderColor: active ? lighting.gold : lighting.hairline,
                          backgroundColor: active ? lighting.surface : 'transparent',
                        }}
                        data-cursor="SELECT"
                      >
                        <svg viewBox="0 0 36 44" className="w-7 h-9" aria-hidden="true">
                          {key === 'pear' && (
                            <path
                              d="M18 3 C26 16, 33 23, 33 30 C33 37, 26.5 41, 18 41 C9.5 41, 3 37, 3 30 C3 23, 10 16, 18 3 Z"
                              fill={active ? lighting.lilacAccent : 'none'}
                              stroke={active ? lighting.ink : lighting.gold}
                              strokeWidth="1.2"
                            />
                          )}
                          {key === 'oval' && (
                            <ellipse
                              cx="18"
                              cy="22"
                              rx="13.5"
                              ry="18.5"
                              fill={active ? lighting.lilacAccent : 'none'}
                              stroke={active ? lighting.ink : lighting.gold}
                              strokeWidth="1.2"
                            />
                          )}
                          {key === 'emerald' && (
                            <polygon
                              points="10,4 26,4 32,10 32,34 26,40 10,40 4,34 4,10"
                              fill={active ? lighting.lilacAccent : 'none'}
                              stroke={active ? lighting.ink : lighting.gold}
                              strokeWidth="1.2"
                            />
                          )}
                        </svg>
                        <span className="text-[10px] uppercase tracking-[0.2em]">
                          {c.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p
                  className="text-[12px] font-light mt-2.5"
                  style={{ color: lighting.mutedInk }}
                >
                  {CUTS[cut].character}
                </p>
              </div>

              {/* Carat Scale Slider */}
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <span
                    className="text-[10px] uppercase tracking-[0.26em]"
                    style={{ color: lighting.mutedInk }}
                  >
                    Stone Weight
                  </span>
                  <span className="font-serif text-[22px] tabular-nums">
                    {carat.toFixed(2)} ct
                  </span>
                </div>
                <input
                  type="range"
                  min={1.5}
                  max={4.0}
                  step={0.1}
                  value={carat}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setCarat(val);
                    audioRef.current?.sliderTick((val - 1.5) / 2.5);
                  }}
                  aria-label="Select diamond carat weight"
                  className="aurelia-slider w-full h-6"
                  data-cursor="DRAG"
                />
                <div
                  className="flex justify-between text-[10px] tabular-nums mt-1"
                  style={{ color: lighting.mutedInk }}
                >
                  <span>1.50 ct</span>
                  <span>2.75 ct</span>
                  <span>4.00 ct</span>
                </div>
              </div>

              {/* Live Interior Engraving */}
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <label
                    htmlFor="ring-engraving"
                    className="text-[10px] uppercase tracking-[0.26em]"
                    style={{ color: lighting.mutedInk }}
                  >
                    Interior Band Engraving
                  </label>
                  <button
                    type="button"
                    onClick={() => setRingView('profile')}
                    className="text-[10px] uppercase tracking-[0.2em] underline underline-offset-4 opacity-70 hover:opacity-100"
                  >
                    Preview Inside Band
                  </button>
                </div>
                <input
                  id="ring-engraving"
                  type="text"
                  maxLength={18}
                  value={engraving}
                  onChange={(e) => setEngraving(e.target.value)}
                  placeholder="Pour Toujours"
                  className="w-full bg-transparent border-b py-2.5 font-serif italic text-xl focus:outline-none transition-colors"
                  style={{
                    borderColor: lighting.gold,
                    color: lighting.ink,
                  }}
                />
                <div
                  className="flex justify-between text-[10px] mt-1.5"
                  style={{ color: lighting.mutedInk }}
                >
                  <span>Hand-engraved italic serif script</span>
                  <span className="tabular-nums">{engraving.length}/18</span>
                </div>
              </div>

              {/* Summary & Consultation Trigger */}
              <div
                className="pt-6 border-t space-y-5"
                style={{ borderColor: lighting.hairline }}
              >
                <div className="flex items-baseline justify-between">
                  <div>
                    <p
                      className="text-[10px] uppercase tracking-[0.24em]"
                      style={{ color: lighting.mutedInk }}
                    >
                      Estimated Atelier Value
                    </p>
                    <p
                      className="text-[11px] mt-1 font-light"
                      style={{ color: lighting.mutedInk }}
                    >
                      Lead time 6–8 weeks · Antwerp &amp; Paris
                    </p>
                  </div>
                  <span className="font-serif text-[32px] leading-none tabular-nums">
                    {formatUsd(estimatedValue)}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={saveCurrentBespoke}
                    className="flex-1 py-4 px-5 border text-[10px] uppercase tracking-[0.24em] font-medium transition-all flex items-center justify-center gap-2 whitespace-nowrap hover:bg-[#E6DFF0]/45"
                    style={{
                      borderColor: isCurrentBespokeSaved ? lighting.gold : lighting.ink,
                      backgroundColor: isCurrentBespokeSaved ? lighting.lilacAccent : 'transparent',
                      color: lighting.ink,
                    }}
                    data-cursor={isCurrentBespokeSaved ? 'VIEW' : 'SAVE'}
                  >
                    <Bookmark
                      className="w-3.5 h-3.5"
                      strokeWidth={1.25}
                      fill={isCurrentBespokeSaved ? 'currentColor' : 'none'}
                    />
                    {isCurrentBespokeSaved ? 'Saved in Collection' : 'Save Study'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openSalon(
                        `Bespoke Study: ${CUTS[cut].label} ${carat.toFixed(2)}ct in ${
                          METALS[metal].label
                        }${engraving.trim() ? ` (“${engraving.trim()}”)` : ''}`
                      )
                    }
                    className="flex-1 py-4 px-5 bg-[#1E1624] text-[#FAF7F2] text-[10px] uppercase tracking-[0.24em] font-medium hover:bg-[#31243B] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    data-cursor="BOOK"
                  >
                    Book Viewing
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMetal('champagne');
                      setCut('pear');
                      setCarat(2.5);
                      setEngraving('Pour Toujours');
                      setRingView('crown');
                      audioRef.current?.tick();
                    }}
                    aria-label="Reset bespoke configuration"
                    className="p-4 border hover:bg-[#E6DFF0]/40 transition-colors flex items-center justify-center"
                    style={{ borderColor: lighting.hairline }}
                  >
                    <RotateCcw className="w-4 h-4" strokeWidth={1.25} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================= */}
      {/* EDITORIAL FOOTER (Deep Plum Charcoal)                             */}
      {/* ================================================================= */}
      <footer className="relative z-10 bg-[#1E1624] text-[#FAF7F2]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-20 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#C5A059]/30">
            <div className="md:col-span-5">
              <p className="font-serif text-3xl tracking-[0.04em] mb-4">
                Aurelia &amp; Co.
              </p>
              <p className="text-[13px] leading-[1.75] text-[#FAF7F2]/65 max-w-[36ch] font-light">
                Independent haute joaillerie house crafting luminous heirloom
                studies between Place Vendôme and Antwerp’s diamond quarter.
              </p>
            </div>

            <div className="md:col-span-3 space-y-6 text-[12px] font-light">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A059] mb-2">
                  Paris Salon
                </p>
                <p className="text-[#FAF7F2]/75">14 Place Vendôme, 75001 Paris</p>
                <p className="text-[#FAF7F2]/55">By private appointment</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A059] mb-2">
                  Antwerp Atelier
                </p>
                <p className="text-[#FAF7F2]/75">Hoveniersstraat 32, 2018 Antwerpen</p>
              </div>
            </div>

            <div className="md:col-span-4">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A059] mb-3">
                Private Dispatches
              </p>
              {newsletterJoined ? (
                <p className="font-serif italic text-xl text-[#E6DFF0] flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C5A059]" strokeWidth={1.5} />
                  Your correspondence has been inscribed.
                </p>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <div className="flex items-center border-b border-[#C5A059]/45 pb-2">
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Email address"
                      aria-label="Email address for private dispatches"
                      className="flex-1 bg-transparent text-[13px] text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="text-[10px] uppercase tracking-[0.24em] text-[#E6DFF0] hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0 pl-4"
                    >
                      Inscribe
                    </button>
                  </div>
                  <p className="text-[11px] text-[#FAF7F2]/45 font-light">
                    Seasonal monograph releases and salon previews.
                  </p>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2]/45">
            <span>© 2026 Aurelia &amp; Co.</span>
            <span>Paris · Antwerp · London</span>
          </div>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* VELVET SLIDE-OUT DRAWER (Lookbook Piece Preview)                  */}
      {/* ================================================================= */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-500 ${
          selectedPiece ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!selectedPiece}
      >
        {/* Backdrop */}
        <div
          onClick={() => {
            setSelectedPiece(null);
            audioRef.current?.velvetSlide(false);
          }}
          className="absolute inset-0 bg-[#1E1624]/60 backdrop-blur-sm"
        />

        {/* Slide-out Deep Plum Velvet Panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label={selectedPiece?.title || 'Piece preview'}
          className={`absolute top-0 right-0 h-full w-full max-w-[540px] bg-[#1E1624] text-[#FAF7F2] border-l border-[#C5A059]/30 overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            selectedPiece ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {selectedPiece && (
            <div className="p-8 md:p-11 flex flex-col min-h-full">
              {/* Top drawer controls */}
              <div className="flex items-center justify-between pb-6 border-b border-[#C5A059]/25">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#C5A059]">
                  {selectedPiece.plate} · {selectedPiece.collection}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPiece(null)}
                  aria-label="Close preview drawer"
                  className="p-2 text-[#FAF7F2]/75 hover:text-[#FAF7F2] transition-colors"
                >
                  <X className="w-5 h-5" strokeWidth={1.25} />
                </button>
              </div>

              {/* Drawer Image Gallery with Studio/Editorial Toggle */}
              <div className="mt-8">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#291F31]">
                  <EditorialImage
                    src={
                      drawerImageView === 'studio'
                        ? selectedPiece.studioImage
                        : selectedPiece.editorialImage
                    }
                    alt={selectedPiece.title}
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      drawerImageView === 'editorial' && selectedPiece.editorialZoomClass
                        ? selectedPiece.editorialZoomClass
                        : ''
                    }`}
                    style={{
                      filter:
                        drawerImageView === 'editorial' && selectedPiece.editorialFilter
                          ? selectedPiece.editorialFilter
                          : lighting.imgFilter,
                    }}
                  />
                </div>
                <div className="flex items-center gap-6 mt-4">
                  {(['studio', 'editorial'] as const).map((view) => {
                    const active = drawerImageView === view;
                    return (
                      <button
                        key={view}
                        type="button"
                        onClick={() => setDrawerImageView(view)}
                        className={`text-[10px] uppercase tracking-[0.24em] pb-1 border-b transition-colors ${
                          active
                            ? 'text-[#FAF7F2] border-[#C5A059]'
                            : 'text-[#FAF7F2]/50 border-transparent hover:text-[#FAF7F2]/80'
                        }`}
                      >
                        {view === 'studio' ? 'Studio Plate' : 'Editorial Study'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Title & price */}
              <div className="mt-8 flex items-baseline justify-between gap-6">
                <h3 className="font-serif font-light text-3xl md:text-4xl leading-tight">
                  {selectedPiece.title}
                </h3>
                <span className="font-serif text-2xl text-[#E6DFF0] tabular-nums whitespace-nowrap shrink-0">
                  {formatUsd(selectedPiece.price)}
                </span>
              </div>

              <p className="text-[13.5px] leading-[1.75] text-[#FAF7F2]/75 font-light mt-4">
                {selectedPiece.description}
              </p>

              {/* Specifications */}
              <div className="mt-8 border-t border-[#C5A059]/25">
                {[
                  { k: 'Material', v: selectedPiece.material },
                  { k: 'Weight', v: selectedPiece.carat },
                  { k: 'Setting', v: selectedPiece.setting },
                  { k: 'Provenance', v: selectedPiece.provenance },
                  { k: 'Atelier Lead', v: selectedPiece.leadTime },
                ].map((spec) => (
                  <div
                    key={spec.k}
                    className="flex items-baseline justify-between gap-4 py-3 border-b border-[#C5A059]/20 text-[12px]"
                  >
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#FAF7F2]/50">
                      {spec.k}
                    </span>
                    <span className="text-right text-[#FAF7F2]/90 font-light">
                      {spec.v}
                    </span>
                  </div>
                ))}
              </div>

              {/* Interactive size selector */}
              <div className="mt-8">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2]/55 mb-3">
                  {selectedPiece.sizeLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedPiece.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 text-[11px] border transition-colors tabular-nums ${
                          active
                            ? 'border-[#C5A059] bg-[#C5A059]/18 text-[#FAF7F2]'
                            : 'border-[#FAF7F2]/20 text-[#FAF7F2]/65 hover:border-[#FAF7F2]/45'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-10 pt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const pieceTitle = selectedPiece.title;
                    const chosenSize = selectedSize || 'Standard';
                    if (!isPieceSaved(selectedPiece.id)) {
                      toggleSaveLookbookPiece(selectedPiece, chosenSize);
                    }
                    openSalon(`Private Viewing: ${pieceTitle} (${chosenSize})`);
                  }}
                  className="flex-1 py-4 px-6 bg-[#FAF7F2] text-[#1E1624] text-[10px] uppercase tracking-[0.26em] font-medium hover:bg-[#E6DFF0] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  Book Private Viewing
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                </button>
                <button
                  type="button"
                  onClick={() => toggleSaveLookbookPiece(selectedPiece, selectedSize)}
                  aria-label={
                    isPieceSaved(selectedPiece.id)
                      ? 'Remove from Private Collection'
                      : 'Save to Private Collection'
                  }
                  className={`p-4 border transition-colors ${
                    isPieceSaved(selectedPiece.id)
                      ? 'border-[#C5A059] text-[#C5A059] bg-[#C5A059]/10'
                      : 'border-[#FAF7F2]/25 text-[#FAF7F2]/75 hover:border-[#FAF7F2]/55'
                  }`}
                >
                  <Heart
                    className="w-4 h-4"
                    strokeWidth={1.25}
                    fill={isPieceSaved(selectedPiece.id) ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* ================================================================= */}
      {/* PRIVATE COLLECTION WISHLIST & APPOINTMENT BOOKING DRAWER          */}
      {/* ================================================================= */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-500 ${
          collectionOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!collectionOpen}
      >
        {/* Scrim Backdrop */}
        <div
          onClick={closeCollectionDrawer}
          className="absolute inset-0 bg-[#1E1624]/65 backdrop-blur-sm"
        />

        {/* Slide-out Deep Plum Velvet Private Collection Panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Private Collection and Appointment Booking"
          className={`absolute top-0 right-0 h-full w-full max-w-[540px] bg-[#1E1624] text-[#FAF7F2] border-l border-[#C5A059]/35 overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            collectionOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-8 md:p-11 flex flex-col min-h-full">
            {/* Drawer header */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#C5A059]/25">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C5A059] mb-1.5">
                  Aurelia &amp; Co. Vault
                </p>
                <h2 className="font-serif text-3xl font-light leading-tight">
                  Private <span className="italic">Collection</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCollectionDrawer}
                aria-label="Close Private Collection drawer"
                className="p-2 text-[#FAF7F2]/75 hover:text-[#FAF7F2] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.25} />
              </button>
            </div>

            {/* Clean two-tab hairline navigation */}
            <div className="flex items-center gap-8 border-b border-[#C5A059]/20 mt-6">
              <button
                type="button"
                onClick={() => {
                  setCollectionTab('saved');
                  audioRef.current?.tick();
                }}
                className={`pb-3 -mb-[1px] text-[10px] uppercase tracking-[0.24em] border-b transition-colors whitespace-nowrap ${
                  collectionTab === 'saved'
                    ? 'border-[#C5A059] text-[#FAF7F2]'
                    : 'border-transparent text-[#FAF7F2]/50 hover:text-[#FAF7F2]/80'
                }`}
              >
                Saved Pieces {savedItems.length > 0 && `(${savedItems.length})`}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCollectionTab('appointment');
                  audioRef.current?.tick();
                }}
                className={`pb-3 -mb-[1px] text-[10px] uppercase tracking-[0.24em] border-b transition-colors whitespace-nowrap ${
                  collectionTab === 'appointment'
                    ? 'border-[#C5A059] text-[#FAF7F2]'
                    : 'border-transparent text-[#FAF7F2]/50 hover:text-[#FAF7F2]/80'
                }`}
              >
                Private Appointment
              </button>
            </div>

            {/* TAB 1: SAVED PIECES */}
            {collectionTab === 'saved' && (
              <div className="flex-1 flex flex-col pt-7">
                {savedItems.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-16 px-4">
                    <Bookmark className="w-7 h-7 text-[#C5A059]/70 mb-5" strokeWidth={1.15} />
                    <p className="font-serif italic text-2xl text-[#E6DFF0] mb-3">
                      Your selection awaits its first study.
                    </p>
                    <p className="text-[13px] leading-[1.7] text-[#FAF7F2]/60 max-w-[32ch] font-light mb-8">
                      Save pieces from the asymmetric lookbook or compose a bespoke
                      solitaire to curate a private viewing tray.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          closeCollectionDrawer();
                          document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-5 py-2.5 border border-[#C5A059]/60 text-[10px] uppercase tracking-[0.22em] text-[#FAF7F2] hover:bg-[#C5A059]/15 transition-colors"
                      >
                        Browse Lookbook
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          closeCollectionDrawer();
                          document.getElementById('bespoke')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-5 py-2.5 bg-[#FAF7F2] text-[#1E1624] text-[10px] uppercase tracking-[0.22em] hover:bg-[#E6DFF0] transition-colors"
                      >
                        Compose Solitaire
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-5 flex-1">
                      {savedItems.map((item) => {
                        if (item.kind === 'piece') {
                          return (
                            <div
                              key={item.key}
                              className="flex gap-4 pb-5 border-b border-[#C5A059]/20"
                            >
                              <div className="w-20 h-24 shrink-0 overflow-hidden bg-[#291F31] border border-[#C5A059]/20">
                                <EditorialImage
                                  src={item.image}
                                  alt={item.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0 flex flex-col justify-between">
                                <div>
                                  <div className="flex items-start justify-between gap-2">
                                    <p className="font-serif text-[21px] leading-tight truncate">
                                      {item.title}
                                    </p>
                                    <button
                                      type="button"
                                      onClick={() => removeSavedItem(item.key)}
                                      aria-label={`Remove ${item.title}`}
                                      className="p-1 text-[#FAF7F2]/40 hover:text-[#FAF7F2] transition-colors shrink-0"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.25} />
                                    </button>
                                  </div>
                                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#FAF7F2]/55 mt-1">
                                    {item.material} · {item.carat}
                                  </p>
                                  <p className="text-[11px] text-[#E6DFF0]/75 mt-1 font-light">
                                    Selected fitting: {item.size}
                                  </p>
                                </div>
                                <div className="flex items-baseline justify-between mt-3">
                                  <span className="text-[9px] uppercase tracking-[0.24em] text-[#C5A059]">
                                    {item.plate}
                                  </span>
                                  <span className="font-serif text-lg tabular-nums">
                                    {formatUsd(item.price)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div
                            key={item.key}
                            className="flex gap-4 pb-5 border-b border-[#C5A059]/20"
                          >
                            <MiniRingThumb metal={item.metal} cut={item.cut} />
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <p className="font-serif text-[21px] leading-tight">
                                    Bespoke {CUTS[item.cut].label} Solitaire
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => removeSavedItem(item.key)}
                                    aria-label="Remove bespoke study"
                                    className="p-1 text-[#FAF7F2]/40 hover:text-[#FAF7F2] transition-colors shrink-0"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" strokeWidth={1.25} />
                                  </button>
                                </div>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#FAF7F2]/55 mt-1">
                                  {METALS[item.metal].short} · {item.carat.toFixed(2)} ct
                                </p>
                                {item.engraving && (
                                  <p className="font-serif italic text-[15px] text-[#E6DFF0]/85 mt-1">
                                    Engraved: “{item.engraving}”
                                  </p>
                                )}
                              </div>
                              <div className="flex items-baseline justify-between mt-3">
                                <button
                                  type="button"
                                  onClick={() => loadBespokeStudy(item)}
                                  className="text-[9px] uppercase tracking-[0.24em] text-[#C5A059] underline underline-offset-4 hover:text-[#E6DFF0] transition-colors"
                                >
                                  Load Study
                                </button>
                                <span className="font-serif text-lg tabular-nums">
                                  {formatUsd(item.price)}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Valuation Summary & Move to Appointment Form */}
                    <div className="pt-7 mt-6 border-t border-[#C5A059]/30 space-y-5">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2]/60">
                          Estimated Tray Value
                        </span>
                        <span className="font-serif text-3xl text-[#E6DFF0] tabular-nums">
                          {formatUsd(savedCollectionTotal)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCollectionTab('appointment');
                          setBookingRef(null);
                          audioRef.current?.tick();
                        }}
                        className="w-full py-4 bg-[#FAF7F2] text-[#1E1624] text-[10px] uppercase tracking-[0.26em] font-medium hover:bg-[#E6DFF0] transition-colors flex items-center justify-center gap-2"
                      >
                        <Calendar className="w-3.5 h-3.5" strokeWidth={1.25} />
                        Arrange Private Viewing
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* TAB 2: SIMULATED PRIVATE APPOINTMENT BOOKING FORM */}
            {collectionTab === 'appointment' && (
              <div className="flex-1 pt-7">
                {bookingRef ? (
                  <div className="py-8 space-y-6">
                    <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#C5A059]">
                      <Check className="w-4 h-4" strokeWidth={1.5} />
                      Invitation Reserved · Simulated Preview
                    </div>
                    <h3 className="font-serif italic text-3xl text-[#FAF7F2] leading-snug">
                      We look forward to welcoming you, {bookingName}.
                    </h3>
                    <p className="text-[13px] leading-[1.75] text-[#FAF7F2]/70 font-light">
                      A concierge viewing tray has been prepared in our {bookingCity}{' '}
                      salon. No real booking or charge has been processed in this
                      interactive prototype.
                    </p>

                    <div className="border-t border-b border-[#C5A059]/25 py-5 space-y-3 text-[12px]">
                      <div className="flex justify-between">
                        <span className="uppercase tracking-[0.2em] text-[10px] text-[#FAF7F2]/50">
                          Reference
                        </span>
                        <span className="tabular-nums text-[#E6DFF0]">{bookingRef}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="uppercase tracking-[0.2em] text-[10px] text-[#FAF7F2]/50">
                          Salon
                        </span>
                        <span>{bookingCity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="uppercase tracking-[0.2em] text-[10px] text-[#FAF7F2]/50">
                          Date &amp; Light
                        </span>
                        <span className="tabular-nums">
                          {bookingDate} · {bookingSlot}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="uppercase tracking-[0.2em] text-[10px] text-[#FAF7F2]/50">
                          Pieces Requested
                        </span>
                        <span className="tabular-nums">
                          {savedItems.length > 0 ? `${savedItems.length} saved` : 'General consultation'}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setBookingRef(null)}
                        className="flex-1 py-3.5 border border-[#C5A059]/50 text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2] hover:bg-[#C5A059]/10 transition-colors"
                      >
                        Modify Request
                      </button>
                      <button
                        type="button"
                        onClick={closeCollectionDrawer}
                        className="flex-1 py-3.5 bg-[#FAF7F2] text-[#1E1624] text-[10px] uppercase tracking-[0.24em] hover:bg-[#E6DFF0] transition-colors"
                      >
                        Return to Maison
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-6">
                    {/* Attached saved tray preview */}
                    <div className="pb-5 border-b border-[#C5A059]/20">
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="text-[10px] uppercase tracking-[0.24em] text-[#C5A059]">
                          Viewing Tray Attached
                        </span>
                        {savedItems.length > 0 && (
                          <span className="text-[11px] tabular-nums text-[#FAF7F2]/60">
                            {savedItems.length} {savedItems.length === 1 ? 'piece' : 'pieces'} ·{' '}
                            {formatUsd(savedCollectionTotal)}
                          </span>
                        )}
                      </div>
                      {savedItems.length > 0 ? (
                        <p className="text-[12.5px] font-light text-[#E6DFF0]/85 leading-relaxed">
                          {savedItems
                            .map((i) =>
                              i.kind === 'piece'
                                ? i.title
                                : `${CUTS[i.cut].label} ${i.carat.toFixed(2)}ct (${METALS[i.metal].short})`
                            )
                            .join(' · ')}
                        </p>
                      ) : (
                        <p className="text-[12px] font-light text-[#FAF7F2]/55">
                          General private consultation — or save pieces from the
                          collection to prepare a tailored viewing tray.
                        </p>
                      )}
                    </div>

                    {/* Salon city selector */}
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2]/55 mb-2.5">
                        Preferred Salon
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(['Paris', 'Antwerp', 'London'] as const).map((city) => (
                          <button
                            key={city}
                            type="button"
                            onClick={() => {
                              setBookingCity(city);
                              audioRef.current?.tick();
                            }}
                            className={`py-2.5 text-[10px] uppercase tracking-[0.22em] border transition-colors ${
                              bookingCity === city
                                ? 'border-[#C5A059] bg-[#C5A059]/18 text-[#FAF7F2]'
                                : 'border-[#FAF7F2]/20 text-[#FAF7F2]/60 hover:border-[#FAF7F2]/40'
                            }`}
                          >
                            {city}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Date & lighting slot */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2]/55 mb-2"
                        >
                          Preferred Date
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          required
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full bg-transparent border-b border-[#C5A059]/45 py-2 text-[13px] text-[#FAF7F2] tabular-nums focus:outline-none focus:border-[#E6DFF0] [color-scheme:dark]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="booking-slot"
                          className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2]/55 mb-2"
                        >
                          Ambient Session
                        </label>
                        <select
                          id="booking-slot"
                          value={bookingSlot}
                          onChange={(e) =>
                            setBookingSlot(
                              e.target.value as
                                | 'Morning · 10:30'
                                | 'Midday · 14:00'
                                | 'Candlelight · 17:30'
                            )
                          }
                          className="w-full bg-[#1E1624] border-b border-[#C5A059]/45 py-2 text-[13px] text-[#FAF7F2] focus:outline-none focus:border-[#E6DFF0]"
                        >
                          <option value="Morning · 10:30">Morning · 10:30</option>
                          <option value="Midday · 14:00">Midday · 14:00</option>
                          <option value="Candlelight · 17:30">Candlelight · 17:30</option>
                        </select>
                      </div>
                    </div>

                    {/* Contact fields */}
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2]/55 mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="Claire Moreau"
                        className="w-full bg-transparent border-b border-[#C5A059]/45 py-2 text-[14px] text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#E6DFF0]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2]/55 mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        placeholder="claire@domain.com"
                        className="w-full bg-transparent border-b border-[#C5A059]/45 py-2 text-[14px] text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#E6DFF0]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-note"
                        className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2]/55 mb-2"
                      >
                        Concierge Note (Optional)
                      </label>
                      <textarea
                        id="booking-note"
                        rows={2}
                        value={bookingNote}
                        onChange={(e) => setBookingNote(e.target.value)}
                        placeholder="Share preferred ring sizes, champagne preference, or bespoke stones…"
                        className="w-full bg-transparent border-b border-[#C5A059]/45 py-2 text-[13px] text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#E6DFF0] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#FAF7F2] text-[#1E1624] text-[10px] uppercase tracking-[0.26em] font-medium hover:bg-[#E6DFF0] transition-colors"
                    >
                      Request Private Appointment
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* ================================================================= */}
      {/* DISCREET SAVE TOAST                                               */}
      {/* ================================================================= */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[70] animate-toast-in px-5 py-2.5 bg-[#1E1624]/92 text-[#FAF7F2] border border-[#C5A059]/50 backdrop-blur-md flex items-center gap-4 shadow-[0_14px_38px_rgba(30,22,36,0.28)] whitespace-nowrap"
        >
          <span className="text-[11px] tracking-[0.08em] font-light">{toastMsg}</span>
          <button
            type="button"
            onClick={() => {
              setToastMsg(null);
              openCollectionDrawer('saved');
            }}
            className="text-[9px] uppercase tracking-[0.24em] text-[#C5A059] hover:text-[#E6DFF0] transition-colors"
          >
            View
          </button>
        </div>
      )}

      {/* ================================================================= */}
      {/* DISCREET CORNER AMBIENT SOUND TOGGLE (Web Audio API)              */}
      {/* ================================================================= */}
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? 'Mute gallery ambient soundscape' : 'Play gallery ambient soundscape'}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-3.5 py-2 backdrop-blur-md border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_8px_24px_rgba(30,22,36,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
        style={{
          backgroundColor:
            lightT > 0.5 ? 'rgba(250, 247, 242, 0.82)' : 'rgba(242, 231, 216, 0.84)',
          borderColor: soundEnabled ? lighting.gold : lighting.hairline,
          color: lighting.ink,
        }}
        data-cursor={soundEnabled ? 'MUTE' : 'LISTEN'}
      >
        {soundEnabled ? (
          <span className="flex items-end gap-[2px] h-3 w-3.5 justify-center" aria-hidden="true">
            <span className="w-[1.5px] h-full origin-bottom acoustic-bar-1" style={{ backgroundColor: lighting.gold }} />
            <span className="w-[1.5px] h-full origin-bottom acoustic-bar-2" style={{ backgroundColor: lighting.gold }} />
            <span className="w-[1.5px] h-full origin-bottom acoustic-bar-3" style={{ backgroundColor: lighting.gold }} />
          </span>
        ) : (
          <VolumeX className="w-3.5 h-3.5 opacity-65" strokeWidth={1.25} />
        )}
        <span className="text-[9px] uppercase tracking-[0.24em] font-medium whitespace-nowrap">
          {soundEnabled ? 'Sound On' : 'Quiet'}
        </span>
        {soundEnabled && <Volume2 className="w-3 h-3 opacity-60 hidden sm:block" strokeWidth={1.25} />}
      </button>
    </div>
  );
}
