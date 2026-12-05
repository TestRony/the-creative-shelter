export type Project = {
  slug: string;
  title: string;
  room: string;
  category: string;
  description: string;
  client: string;
  year: string;
  role: string;
  sample?: boolean;
  cover: { src: string; alt: string };
  heroImage?: { src: string; alt: string; width: number; height: number };
  detailImage?: { src: string; alt: string };
  animal: 'cat' | 'dog' | 'rabbit' | 'hamster' | 'bird';
  profile: 'arch' | 'gable' | 'round' | 'workshop' | 'double' | 'attic';
  annotation: string;
  palette: { name: string; hex: string }[];
  overview: string;
  brief: string;
  challenge: string;
  concept: string;
  process: { title: string; copy: string }[];
  references: string[];
  typography: { specimen: string; direction: string };
  deliverables: string[];
  outcome?: string;
};

export const projects: Project[] = [
  {
    slug: 'fieldwork-coffee',
    title: 'Fieldwork Coffee',
    room: 'The Branding Den',
    category: 'Brand identity',
    description: 'A trail-ready identity for an imagined small-batch coffee roaster.',
    client: 'Fieldwork Coffee · fictional brand',
    year: 'Undated concept',
    role: 'Art direction and visual identity',
    sample: true,
    cover: { src: '/projects/fieldwork-coffee.webp', alt: 'Fieldwork coffee packaging with a trail-marker motif in saffron yellow and deep burgundy' },
    heroImage: { src: '/projects/fieldwork-coffee-large.webp', alt: 'Saffron Fieldwork coffee bags and burgundy trail-marker labels arranged on an ochre surface', width: 1448, height: 541 },
    detailImage: { src: '/projects/fieldwork-coffee.svg', alt: 'Illustrated Fieldwork coffee bag and cup on a yellow field with a trail-mark motif' },
    animal: 'cat',
    profile: 'arch',
    annotation: 'Smells like coffee in here.',
    palette: [
      { name: 'Trail yellow', hex: '#F4B63F' },
      { name: 'Camp stove', hex: '#50202C' },
      { name: 'Canvas', hex: '#FFEDCA' },
      { name: 'Roast', hex: '#28221F' },
    ],
    overview: 'Fieldwork imagines the first cup of coffee on a cold morning outside. The identity borrows the clarity of trail signage and the warmth of a well-worn piece of camping gear.',
    brief: 'Create a recognisable identity that can move from a coffee sack to a takeaway cup and still feel like the same small roaster.',
    challenge: 'Build a pack system that makes roast information easy to find while giving each blend enough room to have its own character.',
    concept: 'A four-point trail marker becomes the organising device across the range. Different arrangements of its parts mark the blends, while a consistent information grid makes them easy to compare.',
    process: [
      { title: 'Find the mark', copy: 'Reduce trail signs, compass points, and rising steam into repeatable shapes.' },
      { title: 'Give it a grid', copy: 'Set a pack hierarchy around blend, origin, and tasting notes with a home for the marker.' },
      { title: 'Take it outside', copy: 'Check the system across small labels, cups, and the broad face of a coffee bag.' },
    ],
    references: ['Trail markers', 'Canvas tags', 'Sun-faded enamel', 'Camp receipts'],
    typography: { specimen: 'First light.', direction: 'A sturdy display grotesk pairs with narrow and carefully spaced field notes. Blend names take the lead and smaller details sit on a steady baseline.' },
    deliverables: ['Wordmark and symbol','Blend and colour system','Coffee bag and cup artwork','Illustrated packaging mockups'],
  },
  {
    slug: 'after-hours-radio',
    title: 'After Hours Radio',
    room: 'The Digital Burrow',
    category: 'Digital campaign',
    description: 'An on-air graphics system for the hours after the city goes quiet.',
    client: 'After Hours Radio · fictional station',
    year: 'Undated concept',
    role: 'Art direction and digital design',
    sample: true,
    cover: { src: '/projects/after-hours-radio.webp', alt: 'Lavender After Hours Radio graphics with oversized type and a dark radio waveform' },
    heroImage: { src: '/projects/after-hours-radio-large.webp', alt: 'After Hours Radio posters and digital graphics photographed under violet lighting', width: 1448, height: 541 },
    detailImage: { src: '/projects/after-hours-radio.svg', alt: 'After Hours Radio graphic layouts with time stamps and a violet waveform' },
    animal: 'hamster',
    profile: 'gable',
    annotation: 'Turn it up a little.',
    palette: [
      { name: 'Frequency', hex: '#AC93F4' },
      { name: 'Midnight', hex: '#242037' },
      { name: 'Feedback', hex: '#D8CDFF' },
      { name: 'Studio light', hex: '#F4EAFE' },
    ],
    overview: 'A visual language for a fictional community radio station that comes alive at night. Each broadcast is a chance to tune into a side of the city you might otherwise miss.',
    brief: 'Design a flexible digital campaign kit for show announcements, episode artwork, and weekly programming.',
    challenge: 'Keep the programme recognisable while allowing a range of hosts, music genres, and formats to feel distinct.',
    concept: 'Time stamps, oversized titles, and a single waveform act as the station’s visual signal. The waveform shifts from asset to asset like a recording in progress.',
    process: [
      { title: 'Set the frequency', copy: 'Distil equaliser readouts and desk labels into simple graphic rules.' },
      { title: 'Lay out a week', copy: 'Build a type hierarchy for show names, hosts, and broadcast times.' },
      { title: 'Test the signal', copy: 'Apply the same grid to square, vertical, and wide formats at real reading sizes.' },
    ],
    references: ['FM displays', 'Club handbills', 'Night buses', 'Cassette labels'],
    typography: { specimen: 'On air.', direction: 'A large grotesk carries the show name. Mono type gives station numbers and time stamps a familiar broadcast rhythm.' },
    deliverables: ['Digital campaign key art','Show and episode templates','Schedule layouts','Motion direction for station IDs'],
  },
  {
    slug: 'orchard-club',
    title: 'Orchard Club',
    room: 'The Packaging Nest',
    category: 'Packaging design',
    description: 'Bright cans and simple fruit shapes for a fictional sparkling drinks range.',
    client: 'Orchard Club · fictional brand',
    year: 'Undated concept',
    role: 'Brand concept and packaging design',
    sample: true,
    cover: { src: '/projects/orchard-club.webp', alt: 'Orchard Club sparkling fruit drinks in colourful illustrated cans' },
    heroImage: { src: '/projects/orchard-club-large.webp', alt: 'Three Orchard Club drinks cans across yellow, peach, and green surfaces', width: 1024, height: 766 },
    detailImage: { src: '/projects/orchard-club.svg', alt: 'Orchard Club illustrated cans with apple and pear graphics and a forest-green wordmark' },
    animal: 'rabbit',
    profile: 'round',
    annotation: 'Picked this morning.',
    palette: [
      { name: 'Leaf', hex: '#C9DC72' },
      { name: 'Orchard', hex: '#223C2D' },
      { name: 'Pear flesh', hex: '#F7F3BE' },
      { name: 'Peach skin', hex: '#F3A67E' },
    ],
    overview: 'Orchard Club imagines a small run of sparkling drinks named after the fruit that goes into them. The cans use broad colour fields and a family of simple cut-fruit shapes.',
    brief: 'Create packaging for a small range of drinks that reads clearly across a café fridge and looks like a set when the cans are together.',
    challenge: 'Give flavour priority while keeping the brand legible around the curvature and small dimensions of a can.',
    concept: 'Fruit profiles act as both illustration and flavour code. A repeated header and label grid hold their place as the shapes and colours change.',
    process: [
      { title: 'Cut the fruit', copy: 'Sketch forms from cross-sections, stems, and small irregularities in the fruit.' },
      { title: 'Wrap the can', copy: 'Set front and side reading distances, with room for flavour and product information.' },
      { title: 'Line up the range', copy: 'Compare the flavour variations against the same grid and background.' },
    ],
    references: ['Market signs', 'Fruit stickers', 'Paper cutouts', 'Picnic tins'],
    typography: { specimen: 'Crack one.', direction: 'Wide, friendly display letters make a shelf-readable wordmark. A small utilitarian sans holds the functional information together.' },
    deliverables: ['Multi-flavour can system','Original fruit motifs','Pack layout studies','Product mockups'],
  },
  {
    slug: 'small-wonders',
    title: 'Small Wonders',
    room: 'The Illustration Corner',
    category: 'Editorial illustration',
    description: 'A pocket-sized field guide for noticing what is already nearby.',
    client: 'Self-directed fictional publication',
    year: 'Undated concept',
    role: 'Illustration and editorial design',
    sample: true,
    cover: { src: '/projects/small-wonders.webp', alt: 'An illustrated Small Wonders field guide with cream pages, blue lettering, and a printed moth' },
    heroImage: { src: '/projects/small-wonders-large.webp', alt: 'Open illustrated Small Wonders field guide on a dusty blue surface', width: 1024, height: 766 },
    detailImage: { src: '/projects/small-wonders.svg', alt: 'Small Wonders illustrated open guide with a moth and botanical motifs' },
    animal: 'bird',
    profile: 'workshop',
    annotation: 'Mind the moths.',
    palette: [
      { name: 'Rain sky', hex: '#90A9CE' },
      { name: 'Night moth', hex: '#253B5D' },
      { name: 'Field paper', hex: '#FEEDD2' },
      { name: 'Marigold', hex: '#E4A754' },
    ],
    overview: 'Small Wonders is an imagined illustrated field guide to everyday life on a walk around the block. It gives each small discovery enough breathing room to reward a slower look.',
    brief: 'Develop an illustration style and a small publication for readers who enjoy observing plants, insects, and details close to home.',
    challenge: 'Make each subject easy to distinguish while preserving the charm and simple scale of a pocket guide.',
    concept: 'A broad silhouette identifies the subject at a glance, then dotted pointers draw attention to the details. Marginal captions leave room for field notes and a little surprise.',
    process: [
      { title: 'Collect the shapes', copy: 'Build a set of silhouettes from wings, leaves, and the edge of a seed pod.' },
      { title: 'Look closer', copy: 'Add dotted annotations and texture around each subject’s characteristic details.' },
      { title: 'Make it pocket-sized', copy: 'Set the pacing of full-spread drawings, short captions, and quieter notes pages.' },
    ],
    references: ['Field journals', 'Block printing', 'Cabinet labels', 'Pressed leaves'],
    typography: { specimen: 'Look closer.', direction: 'A straightforward, open headline pairs with lightly spaced labels. The captions stay small and the pictures set the pace.' },
    deliverables: ['Publication cover direction','Spot illustration set','Editorial spreads','Field-note page template'],
  },
  {
    slug: 'common-ground',
    title: 'Common Ground',
    room: 'The Poster Playground',
    category: 'Poster campaign',
    description: 'A type-led poster series for an imagined neighbourhood gathering.',
    client: 'Common Ground · fictional event',
    year: 'Undated concept',
    role: 'Art direction and graphic design',
    sample: true,
    cover: { src: '/projects/common-ground.webp', alt: 'Common Ground community event posters in tomato red and navy with bold stacked typography' },
    heroImage: { src: '/projects/common-ground-large.webp', alt: 'Two red and blue Common Ground posters on a brick wall framed by leaves', width: 1448, height: 505 },
    detailImage: { src: '/projects/common-ground.svg', alt: 'Common Ground poster variations with navy and tomato-red lettering' },
    animal: 'dog',
    profile: 'double',
    annotation: 'Everyone’s invited.',
    palette: [
      { name: 'Tomato ink', hex: '#EC5A45' },
      { name: 'Night print', hex: '#25294D' },
      { name: 'Poster stock', hex: '#FFECD9' },
      { name: 'Faded red', hex: '#F6A88C' },
    ],
    overview: 'Common Ground imagines a neighbourhood event where a single street becomes a meeting place for the afternoon. A modular poster system makes room for talks, food stalls, and music.',
    brief: 'Develop a two-ink campaign that can be adapted for multiple programmes, printed at different sizes, and recognised on a wall of other announcements.',
    challenge: 'Preserve immediate readability while giving the event the scale and warmth of a public invitation.',
    concept: 'Words occupy the grid like buildings around an open square. Date and place information has a permanent spot, leaving the rest of the composition free to rearrange.',
    process: [
      { title: 'Draw the square', copy: 'Set a compact modular grid from the dimensions of a street poster.' },
      { title: 'Make room', copy: 'Try several arrangements of the event name, dates, and local details.' },
      { title: 'Try two inks', copy: 'Use each colour as both ground and type to test contrast at different sizes.' },
    ],
    references: ['Municipal print', 'Swiss posters', 'Street maps', 'Two-ink flyers'],
    typography: { specimen: 'Meet here.', direction: 'Extra-large, tightly set grotesk headlines sit alongside plain, generously spaced event details.' },
    deliverables: ['Three-poster campaign','Flyer and social adaptations','Two-ink print direction','Modular layout guide'],
  },
  {
    slug: 'soft-signals',
    title: 'Soft Signals',
    room: 'The Creative Attic',
    category: 'Type experiment',
    description: 'A set of typographic studies about what happens when a signal drifts.',
    client: 'Self-directed experimental study',
    year: 'Undated concept',
    role: 'Experimental typography and art direction',
    sample: true,
    cover: { src: '/projects/soft-signals.webp', alt: 'Soft Signals letterforms and repeated woven patterns in pink and aubergine' },
    heroImage: { src: '/projects/soft-signals-large.webp', alt: 'Pink and aubergine Soft Signals typography samples and repeated print patterns', width: 1448, height: 577 },
    detailImage: { src: '/projects/soft-signals.svg', alt: 'Soft Signals specimen layouts with repeated letterforms and pink and aubergine graphics' },
    animal: 'cat',
    profile: 'attic',
    annotation: 'A work in curious progress.',
    palette: [
      { name: 'Soft pink', hex: '#E8ADB8' },
      { name: 'Aubergine', hex: '#48263D' },
      { name: 'Sheer ink', hex: '#F9D8D8' },
      { name: 'Magenta shadow', hex: '#AB4F77' },
    ],
    overview: 'Soft Signals is a self-directed study of letterforms that drift, double, and fold back into place. It treats errors in repetition as raw material for a graphic system.',
    brief: 'Develop a small collection of graphic studies around a single type specimen and a restricted palette.',
    challenge: 'Push repetition and displacement far enough to find new shapes while keeping the source letterform visible.',
    concept: 'Each study starts with one letter and one rule. Changing the interval or the angle produces a new surface without changing the underlying type.',
    process: [
      { title: 'Choose the source', copy: 'Start from a letterform with a distinct curve and stem.' },
      { title: 'Shift the repeats', copy: 'Vary the spacing, scale, and rotation one parameter at a time.' },
      { title: 'Edit the family', copy: 'Select compositions that make an interesting surface and still point back to the original form.' },
    ],
    references: ['Woven repeats', 'Photocopier drift', 'Registration marks', 'Audio interference'],
    typography: { specimen: 'Signal / s.', direction: 'A broad, quiet source shape leaves room for repetition. Small reference numbers track the changes between studies.' },
    deliverables: ['Typographic specimen','Repeat-pattern studies','Editorial layouts','Poster experiment'],
  },
];

export const projectPath = (slug: string) => `/rooms/${slug}`;
export const projectNumber = (index: number) => String(index + 1).padStart(2, '0');
export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
