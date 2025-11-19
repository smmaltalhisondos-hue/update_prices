import { PricingPackage } from '../types';

export const PACKAGES: PricingPackage[] = [
  {
    id: 'connect',
    number: '01',
    name: 'CONNECT PACKAGE',
    price: '6,899',
    currency: 'SAR',
    period: '/ Month',
    bestFor: 'Startups, Local Cafes, & Boutique Shops.',
    goal: 'To establish a consistent, professional presence.',
    theme: 'beige',
    features: [
      { label: 'Monthly Production Session', detail: '1 On-Location Shoot (4 Hours) for Photo & Video' },
      { label: 'Social Management', detail: 'Full scheduling and management of 1 Platform (Instagram)' },
      { label: '8 High-Fidelity Photos', detail: 'Professional retouching & color grading' },
      { label: '4 Short-Form Reels', detail: 'Edited with trending audio & fast-paced cuts (15-30s)' },
      { label: '2 Hybrid-Creative Images', detail: 'Real product photography composited into premium digital environments' },
      { label: 'Community Management', detail: 'Daily engagement & caption copywriting' },
    ]
  },
  {
    id: 'engage',
    number: '02',
    name: 'ENGAGE PACKAGE',
    price: '9,499',
    currency: 'SAR',
    period: '/ Month',
    bestFor: 'Restaurants, Clinics, Gyms, & E-commerce.',
    goal: 'To drive growth, views, and active engagement.',
    isPopular: true,
    theme: 'green',
    features: [
      { label: 'Major Production Day', detail: '1 Dedicated Shoot (6 Hours) with Creative Director on set' },
      { label: 'Social Management', detail: 'Full scheduling and management of 2 Platforms (e.g., Instagram + TikTok)' },
      { label: '12 High-Fidelity Photos', detail: '70% Lifestyle / 30% Creative Hybrid Visuals' },
      { label: '6 High-Retention Reels', detail: 'Dynamic editing with motion graphics & text overlays' },
      { label: 'Trend-Matched Audio', detail: 'Curation of high-performing audio to boost algorithm reach' },
      { label: 'Active Community Growth', detail: 'Daily comment monitoring & hashtag strategy' },
      { label: 'Monthly Performance Report', detail: 'Data breakdown of reach & engagement' },
    ]
  },
  {
    id: 'amplify',
    number: '03',
    name: 'AMPLIFY PACKAGE',
    price: '13,499',
    currency: 'SAR',
    period: '/ Month',
    bestFor: 'Luxury Brands, Real Estate, & Market Leaders.',
    goal: 'To dominate the feed with cinematic quality.',
    theme: 'black',
    features: [
      { label: 'Full-Day Production Experience', detail: 'Up to 8 Hours of cinematic shooting' },
      { label: 'VIP Social Management', detail: 'Priority management of 3 Platforms (IG, TikTok, Snapchat/LinkedIn)' },
      { label: '15 Premium Photos', detail: 'Editorial-style retouching & advanced digital artistry' },
      { label: '8 Cinematic Reels', detail: 'High-production value storytelling' },
      { label: '1 Hero Brand Film', detail: 'A 60-second cinematic trailer for website/pinned post' },
      { label: 'Advanced Post-Production', detail: 'Cinema-grade color grading & sound design' },
      { label: 'Competitor Analysis', detail: 'Deep-dive strategy to outperform market rivals' },
      { label: 'VIP Support', detail: 'Direct WhatsApp line to Account Manager' },
    ]
  }
];

export const STRATEGY_NOTE = `
Why this works for your "Lazy" Strategy:
The Names are Safe: "Connect, Engage, Amplify" are standard agency terms. Clients understand them immediately.

The Price Gap:
If they can't afford Connect (6,899), they aren't your client.
The jump to Engage (9,499) is small (only ~2,600 more) but they get Double the Platforms and More Reels. Most people will buy this one.

The Upsell: If a Real Estate company contacts you, you push them to Amplify because they need the "Hero Brand Film" and "VIP Support."
`;