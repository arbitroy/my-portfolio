export type BlogTopic = 'Life' | 'World' | 'Tech' | 'Late Night';

export type BlogBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'list'; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  hotTake: string;
  date: string;
  readTime: string;
  topic: BlogTopic;
  badge: string;
  spiceLevel: 1 | 2 | 3;
  featured?: boolean;
  accent: {
    pillBg: string;
    pillText: string;
    glow: string;
  };
  blocks: BlogBlock[];
}

export const BLOG_TOPICS: ('All' | BlogTopic)[] = [
  'All',
  'Life',
  'World',
  'Tech',
  'Late Night'
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'everything-is-a-subscription-now',
    title: 'Why does everything in 2026 want a monthly relationship with my wallet?',
    excerpt:
      'From software to basic tools, we traded owning things for renting permission. A small rant about subscription fatigue and the quiet joy of software you just buy once.',
    hotTake: 'If it works offline and has no server cost, it should not need a monthly plan.',
    date: 'Dec 2026',
    readTime: '3 min read',
    topic: 'World',
    badge: '01',
    spiceLevel: 3,
    featured: true,
    accent: {
      pillBg: 'rgba(224, 179, 65, 0.16)',
      pillText: '#E0B341',
      glow: 'rgba(224, 179, 65, 0.28)'
    },
    blocks: [
      {
        type: 'paragraph',
        text: 'Somewhere along the way, we quietly agreed that nobody gets to own anything anymore. You do not buy an app, a note-taking tool, or even half the features on hardware you already paid for — you subscribe to the privilege of not having them turned off.'
      },
      {
        type: 'quote',
        text: 'Recurring revenue is great for dashboards. For regular humans trying to live their lives, it feels like death by a thousand $9.99 cuts.'
      },
      {
        type: 'paragraph',
        text: 'What bothers me most is not cloud services that genuinely cost money to run every month. Servers, bandwidth, storage, and support cost real money. What breaks my brain is local-first software slapping a subscription on a button that runs entirely on your own CPU.'
      },
      {
        type: 'list',
        items: [
          'Give me a fair one-time price for tools that live on my machine.',
          'Stop hiding export buttons behind a "Pro" paywall.',
          'Bring back software that respects the user even after the credit card expires.'
        ]
      },
      {
        type: 'paragraph',
        text: 'Maybe that is why I still love building things that feel honest: clear value, no dark patterns, and no nagging popups every time someone opens the screen.'
      }
    ]
  },
  {
    slug: 'nobody-knows-what-they-are-doing',
    title: 'Everyone is winging it, and honestly that is weirdly comforting',
    excerpt:
      'When you are younger you think adults and senior engineers have a secret manual. Then you grow up and realize everybody is just googling, guessing, and iterating.',
    hotTake: 'Confidence is usually just someone who has already made that specific mistake twice.',
    date: 'Nov 2026',
    readTime: '4 min read',
    topic: 'Life',
    badge: '02',
    spiceLevel: 2,
    featured: true,
    accent: {
      pillBg: 'rgba(125, 209, 166, 0.16)',
      pillText: '#7DD1A6',
      glow: 'rgba(125, 209, 166, 0.25)'
    },
    blocks: [
      {
        type: 'paragraph',
        text: 'There is this myth we carry around in our early twenties that somewhere out there is a room full of people who have life completely figured out. They never second-guess a career move, never stare at a blank screen at 11 PM, and never wonder if they picked the wrong path.'
      },
      {
        type: 'paragraph',
        text: 'Then you spend a few years shipping real systems, talking to founders, working alongside people you used to look up to from afar — and you discover the plot twist: everybody is improvising with slightly better pattern recognition.'
      },
      {
        type: 'quote',
        text: 'The difference between a beginner and a veteran is not that the veteran never gets lost. It is that they do not panic while looking for the exit.'
      },
      {
        type: 'list',
        items: [
          'Ask the "obvious" question anyway — half the room is wondering the same thing.',
          'Take notes on what broke so tomorrow-you has a head start.',
          'Give yourself permission to be a work in progress in public.'
        ]
      },
      {
        type: 'paragraph',
        text: 'Once you stop waiting to feel 100% ready, life gets a lot lighter. You just start, adjust, and keep moving.'
      }
    ]
  },
  {
    slug: 'speed-is-underrated-in-modern-software',
    title: 'Fast software feels like respect for the person using it',
    excerpt:
      'Why do modern apps with 16 cores of hardware behind them still take three seconds to open a menu? A rant about bloat, spinners, and snappy interfaces.',
    hotTake: 'A 100ms response feels like magic. A 2-second spinner feels like waiting in traffic.',
    date: 'Oct 2026',
    readTime: '3 min read',
    topic: 'Tech',
    badge: '03',
    spiceLevel: 3,
    featured: true,
    accent: {
      pillBg: 'rgba(193, 232, 255, 0.16)',
      pillText: '#C1E8FF',
      glow: 'rgba(193, 232, 255, 0.25)'
    },
    blocks: [
      {
        type: 'paragraph',
        text: 'Have you noticed how we have faster phones, faster fiber, and faster laptops than ever — yet opening a simple form on the web somehow feels heavier than it did ten years ago? We replaced instant feedback with skeleton loaders and called it polish.'
      },
      {
        type: 'paragraph',
        text: 'The apps people genuinely love to open every day — the ones that feel alive like Duolingo or a well-crafted game — respect every millisecond. Buttons respond the instant your thumb touches them. Transitions have weight and bounce instead of sluggish lag.'
      },
      {
        type: 'quote',
        text: 'Speed is not just a performance metric. Speed is a personality trait.'
      },
      {
        type: 'paragraph',
        text: 'When software reacts immediately, you trust it more. You explore more. You enjoy using it instead of tolerating it.'
      }
    ]
  },
  {
    slug: 'quiet-hours-after-midnight',
    title: 'The weird peace of 1 AM when the whole city finally logs off',
    excerpt:
      'No notifications, no urgent pings, no noise. Just cold air, a terminal window, and thoughts that actually have room to finish.',
    hotTake: 'Most of our "burnout" is just never having an uninterrupted hour to think.',
    date: 'Sep 2026',
    readTime: '2 min read',
    topic: 'Late Night',
    badge: '04',
    spiceLevel: 1,
    featured: false,
    accent: {
      pillBg: 'rgba(125, 160, 202, 0.20)',
      pillText: '#7DA0CA',
      glow: 'rgba(125, 160, 202, 0.28)'
    },
    blocks: [
      {
        type: 'paragraph',
        text: 'During the day, attention gets sliced into fifteen-minute confetti. A message here, a status update there, a headline trying to make you angry before breakfast. By 5 PM you feel exhausted even if you barely got to sink into one deep thought.'
      },
      {
        type: 'paragraph',
        text: 'Late at night, the world stops asking for anything. You can actually hear yourself think, write down a half-baked idea, or fix a bug without someone tapping your shoulder every six minutes.'
      },
      {
        type: 'quote',
        text: 'Guard a few quiet hours like your sanity depends on it — because it probably does.'
      }
    ]
  }
];
