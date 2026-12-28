export const TOOL_CATEGORIES = [
  {
    id: 'health',
    title: 'Health & Records',
    shortTitle: 'Health',
    subtitle: 'India UIP & IAP schedule with private reminders, history, CSV & PDF record (always confirm with your pediatrician).',
    items: [
      {href: '/vaccines/', badge: 'India UIP & IAP', emoji: '💉', title: 'Vaccination Reminder & Record', short: 'Vaccine Guide', blurb: 'Birth–6 yrs tracker & PDF', desc: 'Birth–6 yrs schedule, upcoming due reminders (.ics calendar), history log, CSV & printable PDF record.', tone: 'tone-mint', tileBg: '#dcfce7'},
    ],
  },
  {
    id: 'memories',
    title: 'Memories & Milestones',
    shortTitle: 'Memories',
    subtitle: 'Create keepsakes, invitations, and enhanced baby portraits right on your device.',
    items: [
      {href: '/milestones/', badge: 'Share PNG', emoji: '🎂', title: 'Milestone Card Maker', short: 'Milestones', blurb: '1–12M PNG cards', desc: '1–12M & first-milestone PNG cards for WhatsApp & Instagram.', tone: 'tone-blush', tileBg: '#fce7f3'},
      {href: '/invites/', badge: 'WhatsApp Invite', emoji: '💌', title: 'Birthday Invitation Maker', short: 'Invitations', blurb: 'Birthday & Namkaran', desc: '1st Birthday, Namkaran, Annaprashan & Baby Shower PNG invites.', tone: 'tone-lavender', tileBg: '#ede9fe'},
      {href: '/collage/', badge: 'Photo Booth', emoji: '🖼️', title: 'Polaroid Collage Maker', short: 'Collage', blurb: 'Booth strip & grid', desc: 'Turn 2–12 baby photos into booth strips, Polaroids, or grids.', tone: 'tone-peach', tileBg: '#ffedd5'},
      {href: '/studio/', badge: '1-Tap Light', emoji: '✨', title: 'Soft Baby Photo Studio', short: 'Photo Studio', blurb: 'Brighten dim photos', desc: 'Warm up dim home baby photos with studio presets locally.', tone: 'tone-cream', tileBg: '#fef3c7'},
    ],
  },
  {
    id: 'helpers',
    title: 'Parenting Helpers',
    shortTitle: 'Helpers',
    subtitle: 'Everyday calm, age-based play ideas, and meaningful name discovery.',
    items: [
      {href: '/activities/', badge: '0–3 Years', emoji: '🧸', title: 'Activities for Babies', short: 'Activities', blurb: 'Play by age group', desc: 'Age-based visual, tummy-time, sensory, language & creative play ideas.', tone: 'tone-peach', tileBg: '#ffedd5'},
      {href: '/sleep/', badge: 'Timer + Audio', emoji: '🌙', title: 'Baby Sleep Soundboard', short: 'Sleep Sounds', blurb: 'White noise & timer', desc: 'White noise, rain, waves & shush with 15/30/60 min auto-fade.', tone: 'tone-twilight', tileBg: '#e0e7ff'},
      {href: '/names/', badge: 'Search + Art', emoji: '🪷', title: 'Baby Name Explorer & Art', short: 'Baby Names', blurb: 'Meanings & Name Art', desc: 'Search Indian names, meanings & origins — create Name Art PNGs.', tone: 'tone-blush', tileBg: '#fce7f3'},
      {href: '/rewards/', badge: 'Star Chart', emoji: '⭐', title: 'Kids Reward Chart', short: 'Reward Chart', blurb: 'Weekly star habits', desc: 'Weekly habit & star tracker saved locally + printable PDF chart.', tone: 'tone-cream', tileBg: '#fef9c3'},
    ],
  },
  {
    id: 'learning',
    title: 'Learning & Creativity',
    shortTitle: 'Learning',
    subtitle: 'Screen-light, ad-free creative play and printable A4 learning sheets for kids.',
    items: [
      {href: '/#storybook', badge: '6-Page Book', emoji: '📖', title: 'Personalized Storybook Maker', short: 'Storybook', blurb: 'Read aloud & PDF', desc: 'Illustrated Hinglish/English bedtime books with read-aloud & PDF.', tone: 'tone-lavender', tileBg: '#ede9fe'},
      {href: '/worksheets/', badge: 'A4 PDF', emoji: '✏️', title: 'Kids Worksheet Generator', short: 'Worksheets', blurb: 'ABC, 123 & Maths', desc: 'Printable tracing ABC/123, simple maths & counting worksheets.', tone: 'tone-mint', tileBg: '#dcfce7'},
      {href: '/quiz/', badge: 'Interactive', emoji: '🧠', title: 'Kids Quiz Generator', short: 'Kids Quiz', blurb: 'Fun ad-free quiz', desc: 'Fun ad-free quizzes: Animals, Colors, Fruits, India & Numbers.', tone: 'tone-twilight', tileBg: '#e0e7ff'},
      {href: '/coloring/', badge: 'Digital + Print', emoji: '🎨', title: 'Kids Coloring Book', short: 'Coloring Book', blurb: 'Draw or print sheet', desc: 'Color on screen with crayons or print clean A4 outline pages.', tone: 'tone-blush', tileBg: '#fce7f3'},
      {href: '/flashcards/', badge: 'A4 PDF', emoji: '📚', title: 'Printable Flashcards', short: 'Flashcards', blurb: 'Real photos + custom', desc: 'Animals, fruits, colors, numbers & family words — EN + Hinglish.', tone: 'tone-peach', tileBg: '#ffedd5'},
      {href: '/rattle/', badge: 'Baby Toy', emoji: '🪇', title: 'Xylophone & Shake Rattle', short: 'Baby Rattle', blurb: 'Soft musical toy', desc: 'Gentle pastel tap xylophone, mini lullaby & shake chimes.', tone: 'tone-cream', tileBg: '#fef3c7'},
      {href: '/piano/', badge: 'Kid-Safe Lock', emoji: '🎹', title: 'Kid-Safe Baby Piano', short: 'Safe Piano', blurb: 'A–Z & touch fullscreen', desc: 'Distraction-free fullscreen piano where only A–Z keys & touch work.', tone: 'tone-lavender', tileBg: '#ede9fe'},
      {href: '/game/', badge: 'Family Fun', emoji: '🃏', title: 'Memory Flip Game', short: 'Memory Game', blurb: 'Custom family faces', desc: 'Match cute animals, Hansvi moods, or your own family photos.', tone: 'tone-mint', tileBg: '#dcfce7'},
    ],
  },
];

export const ALL_TOOLS_COUNT = TOOL_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);
