import type { ImageMetadata } from 'astro';

import campaignStill from '../../assets/2023-Creative-Minds-29-web.jpg';
import photoExample01 from '../../assets/photo-example-01.jpg';
import photoExample03 from '../../assets/photo-example-03.jpg';
import photoExample04 from '../../assets/photo-example-04.jpg';
import photoExample05 from '../../assets/photo-example-05.jpg';
import photoExample06 from '../../assets/photo-example-06.jpg';
import photoExample08 from '../../assets/photo-example-08.jpg';
import creatorPortrait from '../../assets/photograph-of-skin-schema.jpg';
import armani from '../../assets/workedwith/armani-beauty.png';
import ceceFreade from '../../assets/workedwith/cece-freade.png';
import heretic from '../../assets/workedwith/heretic-parfum.png';
import madameGabriela from '../../assets/workedwith/madame-gabriela.png';
import naturopathica from '../../assets/workedwith/naturopathica.png';
import nuna from '../../assets/workedwith/nuna-beauty-lab.png';
import orpheus from '../../assets/workedwith/orpheus.svg';
import perricone from '../../assets/workedwith/perricone-md.svg';
import queen from '../../assets/workedwith/queen-musia.avif';
import sabiRitual from '../../assets/workedwith/sabi-ritual.png';
import saintJane from '../../assets/workedwith/saint-jane.png';
import saya from '../../assets/workedwith/saya.webp';
import skinMedica from '../../assets/workedwith/skinmedica.svg';
import solawave from '../../assets/workedwith/solawave.svg';
import somedaySunday from '../../assets/workedwith/someday-sunday.png';
import spongelle from '../../assets/workedwith/spongelle.svg';
import valentino from '../../assets/workedwith/valentino@2x.png';
import valmont from '../../assets/workedwith/valmont.svg';

export const creatorImages = {
  portrait: creatorPortrait,
  campaignStill,
};

export const brandLogos = [
  { src: valentino, alt: 'Valentino', className: 'w-[8.5rem]' },
  { src: armani, alt: 'Armani Beauty', className: 'w-[6rem]' },
  { src: valmont, alt: 'Valmont', className: 'w-[7.5rem]' },
  { src: skinMedica, alt: 'SkinMedica', className: 'w-[9rem]' },
  { src: perricone, alt: 'Perricone MD', className: 'w-[9rem]' },
  { src: saintJane, alt: 'Saint Jane Beauty', className: 'w-[8rem]' },
  { src: naturopathica, alt: 'Naturopathica', className: 'w-[11rem]' },
  { src: orpheus, alt: 'Orpheus Skin', className: 'w-[7rem]' },
  { src: nuna, alt: 'NUNA Beauty Lab', className: 'w-[7.5rem]' },
  { src: solawave, alt: 'Solawave', className: 'w-[7.5rem]' },
  {
    src: madameGabriela,
    alt: 'Madame Gabriela Beauty',
    className: 'w-[10rem]',
  },
  { src: spongelle, alt: 'Spongellé', className: 'w-[8rem]' },
  { src: heretic, alt: 'Heretic Parfum', className: 'w-[11rem]' },
  { src: ceceFreade, alt: 'CeCe Freade', className: 'w-[6rem]' },
  { src: saya, alt: 'Saya', className: 'w-[4rem]' },
  { src: sabiRitual, alt: 'Sabi Ritual', className: 'w-[8.5rem]' },
  { src: queen, alt: 'Queen Musia', className: 'w-[6.5rem]' },
  { src: somedaySunday, alt: 'Someday Sunday', className: 'w-[6.5rem]' },
];

export const proofPoints = [
  {
    title: 'Authenticity at scale',
    text: 'Visuals made by a real creator that feel credible, specific, and true to how beauty customers actually discover products.',
  },
  {
    title: 'Polish for brand use',
    text: 'Concepting, shooting, and editing are handled with a refined visual standard your team can use across launches, socials, and campaigns.',
  },
  {
    title: 'Beauty niche fit',
    text: 'A focused understanding of skincare, makeup, wellness, product textures, routines, and the details that make beauty content convert.',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Find the product truth',
    text: 'We align on the audience, product qualities, brand guardrails, and the result the campaign needs.',
  },
  {
    number: '02',
    title: 'Build the story',
    text: 'I shape a clear concept, shot plan, and review path, then create imagery where the product earns its place.',
  },
  {
    number: '03',
    title: 'Extend the idea',
    text: 'You receive polished assets for the channels you need now, with a campaign structure the brand can return to.',
  },
];

export const startingRates = [
  {
    title: 'Product Photo Sets',
    type: 'Photo Set',
    price: '$150',
    text: 'Refined product photography and texture visuals for skincare, makeup, and wellness brands.',
    specs: [
      ['Assets', '3'],
      ['Turnaround', '2 weeks'],
      ['Revisions', '1'],
      ['Length', 'N/A'],
    ],
  },
  {
    title: 'Short Product Videos',
    type: 'Short Video',
    price: '$350',
    text: 'Short videos for product showcases, unboxings, tutorials, product results, hooks, and beauty routines.',
    specs: [
      ['Assets', '1'],
      ['Turnaround', '2 weeks'],
      ['Revisions', '1'],
      ['Length', 'Up to 12 seconds'],
    ],
  },
  {
    title: 'Short Product Stories',
    type: 'Short Product Story',
    price: '$500',
    text: 'Concise beauty films with product context, lifestyle detail, sensory focus, and considered pacing.',
    specs: [
      ['Assets', '1'],
      ['Turnaround', '2 weeks'],
      ['Revisions', '1'],
      ['Length', 'Up to 30 seconds'],
    ],
  },
];

type RangeMedia =
  | {
      kind: 'image';
      src: ImageMetadata;
      alt: string;
    }
  | {
      kind: 'video';
      src: string;
      alt: string;
    };

type RangeExample = {
  id: string;
  kind: 'image' | 'video';
  src: ImageMetadata | string;
  label: string;
  carouselTitle: string;
  alt: string;
  columnWeight: number;
  aspectRatio: string;
  objectPosition: string;
  mediaTransform: string;
  carouselMedia: RangeMedia[];
};

export const rangeExamples = [
  {
    id: 'photo-set',
    kind: 'image',
    src: photoExample03,
    label: 'Photo set',
    carouselTitle: 'Photography examples',
    alt: 'Skincare product photography by Skin Schema',
    columnWeight: 0.8,
    aspectRatio: '4 / 5',
    objectPosition: 'center',
    mediaTransform: 'none',
    carouselMedia: [
      {
        kind: 'image',
        src: photoExample08,
        alt: 'Instagram high quality skincare photography example',
      },
      {
        kind: 'image',
        src: photoExample01,
        alt: 'Instagram high quality skincare photography example',
      },
      {
        kind: 'image',
        src: photoExample03,
        alt: 'Instagram high quality skincare photography example',
      },
      {
        kind: 'image',
        src: photoExample04,
        alt: 'Instagram high quality skincare photography example',
      },
      {
        kind: 'image',
        src: photoExample05,
        alt: 'Instagram high quality skincare photography example',
      },
      {
        kind: 'image',
        src: photoExample06,
        alt: 'Instagram high quality skincare photography example',
      },
    ],
  },
  {
    id: 'short-form-video',
    kind: 'video',
    src: '/media/videos/short-02.mp4',
    label: 'Short video',
    carouselTitle: 'Short product video examples',
    alt: 'Short beauty routine product video by Skin Schema',
    columnWeight: 0.5625,
    aspectRatio: '9 / 16',
    objectPosition: 'center',
    mediaTransform: 'none',
    carouselMedia: [
      {
        kind: 'video',
        src: '/media/videos/short-01.mp4',
        alt: 'Short skincare product texture video',
      },
      {
        kind: 'video',
        src: '/media/videos/short-02.mp4',
        alt: 'Short beauty routine product video',
      },
      {
        kind: 'video',
        src: '/media/videos/short-03.mp4',
        alt: 'Short makeup and skincare product video',
      },
    ],
  },
  {
    id: 'premium-video',
    kind: 'video',
    src: '/media/videos/premium-02.mp4',
    label: 'Product story film',
    carouselTitle: 'Product story film examples',
    alt: 'Beauty product story film by Skin Schema',
    columnWeight: 0.5625,
    aspectRatio: '9 / 16',
    objectPosition: 'center',
    mediaTransform: 'none',
    carouselMedia: [
      {
        kind: 'video',
        src: '/media/videos/premium-01.mp4',
        alt: 'Skincare product story film with sensory detail',
      },
      {
        kind: 'video',
        src: '/media/videos/premium-02.mp4',
        alt: 'Beauty product ritual film',
      },
      {
        kind: 'video',
        src: '/media/videos/premium-03.mp4',
        alt: 'Skincare campaign storytelling film',
      },
    ],
  },
] satisfies RangeExample[];
