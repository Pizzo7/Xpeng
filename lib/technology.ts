import type { Media, PageBlock, PageStat } from "@/lib/pages";

export interface TechnologyPage {
  slug: string;
  name: string;
  description: string;
  hero: { title: string; body: string; media: Media; stats?: PageStat[]; imageClassName?: string; actions: { href: string; label: string }[] };
  intro: { title: string; body: string };
  blocks: PageBlock[];
  cta: { title: string; body: string; image: string; actions: { href: string; label: string }[] };
  notes: string[];
}

const testNote =
  "Figures come from XPENG's own laboratory testing, as published on xpeng.com. Real results vary with the model, its condition and how it is used.";
const assistNote =
  "XPILOT ASSIST and parking functions are driver assistance. The driver must stay alert and in control at all times. Availability depends on the model and on local approval.";
const equipmentNote = "Not every feature is on every model or trim. Our team confirms what each car for Ghana includes.";

/** Facts checked on xpeng.com on 27 December 2026. */
export const technologyPages: TechnologyPage[] = [
  {
    slug: "ai-car",
    name: "AI Car",
    description: "How XPENG cars see the road, help you drive and park, and keep improving.",
    hero: {
      title: "AI Car",
      body: "A car that sees the road, understands you and gets better with time.",
      media: { image: "/models/p7-plus/assist" },
      stats: [
        { value: "750 TOPS", label: "Turing AI chip" },
        { value: "120 m", label: "Road read ahead" },
        { value: "12 min", label: "10 to 80% charge" },
      ],
      actions: [
        { href: "/test-drive", label: "Book a Test Drive" },
        { href: "/models", label: "See the models" },
      ],
    },
    intro: {
      title: "Smart where it helps you most",
      body: "XPENG develops the software, the AI models, the chip and the car together. Each part is made to work with the others.",
    },
    blocks: [
      {
        type: "tabs",
        title: "An extra pair of eyes",
        items: [
          { title: "Help on the road", body: "One AI model goes from seeing the road to steering, for smoother, more natural assistance.", image: "/models/gx/drive" },
          { title: "Help with parking", body: "Finds the space, then handles the steering while you watch.", image: "/models/p7-plus/auto-park" },
          { title: "A view all around", body: "Cameras and sensors watch for cars, people and obstacles.", image: "/models/g7/sensors" },
        ],
      },
      {
        type: "rail",
        title: "One brain, built in-house",
        body: "Four layers that XPENG designs itself.",
        items: [
          { title: "Cloud AI model", body: "A very large model trained in the cloud. It teaches the smaller one in the car.", image: "/models/g6/ota" },
          { title: "On-board AI model", body: "Runs inside the car, so it can react at once.", image: "/models/g7/topview" },
          { title: "Turing AI chip", body: "XPENG's own chip, designed for large AI models.", image: "/technology/turing-chips" },
          { title: "Canghai platform", body: "The computing base that links the chip, the sensors and the software.", image: "/models/gx/handling" },
        ],
      },
      { type: "film", title: "A cabin that understands you", body: "Speak naturally from any seat. Screens, seats, air and music respond.", image: "/models/g9/dash" },
      {
        type: "tabs",
        title: "Your assistant on board",
        items: [
          { title: "Just say it", body: "Ask for a cooler cabin, a song or a route, in your own words.", image: "/models/gx/voice" },
          { title: "Scenes for every moment", body: "One touch sets up the cabin for rest, for a film or for your pet.", image: "/models/p7-plus/pet" },
          { title: "New features over the air", body: "The car updates while it is parked, like your phone.", image: "/models/g6/screen" },
        ],
      },
      {
        type: "film",
        title: "A chassis that feels bumps before you do",
        body: "The AI chassis reads the road ahead and softens the suspension in time.",
        image: "/models/g7/mountain-road",
        stats: [
          { value: "120 m", label: "Road read ahead" },
          { value: "1,000", label: "Road scans a second" },
          { value: "200", label: "Suspension changes a second" },
        ],
      },
      {
        type: "tabs",
        title: "Charge while you have a coffee",
        items: [
          { title: "5C AI battery", body: "From 10 to 80% in about 12 minutes on a fast enough charger.", image: "/models/g7/battery" },
          { title: "800V platform", body: "A high-voltage silicon carbide system that charges faster and wastes less.", image: "/models/g7/platform" },
          { title: "Liquid-cooled fast charger", body: "XPENG's S5 charger cuts the current in milliseconds if anything is wrong.", image: "/models/p7-plus/charging" },
        ],
      },
    ],
    cta: {
      title: "Feel it for yourself",
      body: "Twenty minutes behind the wheel says more than any page.",
      image: "/models/gx/side",
      actions: [
        { href: "/test-drive", label: "Book a Test Drive" },
        { href: "/technology/turing-ai-chip", label: "Meet the Turing chip" },
      ],
    },
    notes: [
      assistNote,
      testNote,
      "The 12-minute charge was measured on a 2025 XPENG G9 with an XPENG S5 liquid-cooled charger.",
      equipmentNote,
    ],
  },
  {
    slug: "ai-robot",
    name: "AI Robot",
    description: "Meet IRON, XPENG's humanoid robot, and the technology it shares with the cars.",
    hero: {
      title: "Meet IRON",
      body: "XPENG's humanoid robot. It walks, works and moves much like we do.",
      media: { image: "/technology/robot-hero" },
      imageClassName: "object-top",
      stats: [
        { value: "22", label: "Movements in each hand" },
        { value: "3", label: "Turing AI chips" },
        { value: "8 years", label: "Of research" },
      ],
      actions: [
        { href: "https://www.xpeng.com/technology/ai_robot_iron", label: "Watch the films on xpeng.com" },
        { href: "/technology/turing-ai-chip", label: "The chip inside" },
      ],
    },
    intro: {
      title: "The same intelligence, on two legs",
      body: "IRON uses the same AI know-how and the same Turing chip as XPENG cars. What helps a car understand a street helps a robot understand a room.",
    },
    blocks: [
      {
        type: "rail",
        title: "What IRON can do",
        body: "Everyday skills, learned step by step.",
        items: [
          { title: "Walk like us", body: "A flexible spine and steady balance give it a natural stride.", image: "/technology/robot-walk" },
          { title: "Make a coffee", body: "Precise arms and gentle hands manage small, careful jobs.", image: "/home/intelligence" },
          { title: "Guide a tour", body: "It leads visitors and explains what they see.", image: "/technology/robot-guide" },
          { title: "Help in the showroom", body: "It introduces a car and answers questions.", image: "/technology/robot-retail" },
          { title: "Welcome visitors", body: "It greets people and looks after a building.", image: "/technology/robot-patrol" },
        ],
      },
      {
        type: "slider",
        title: "Shaped like us",
        body: "Look closer at how IRON is built.",
        items: [
          { title: "A face that is a screen", body: "A curved 3D display lets IRON look, listen, speak and show expression.", image: "/technology/robot-head" },
          { title: "Shoulders that reach", body: "The joints lift, turn and stretch, close to a human shoulder.", image: "/technology/robot-shoulders" },
          { title: "Hands with a fine touch", body: "Tiny joints give each hand 22 separate movements.", image: "/technology/robot-hands" },
          { title: "Soft, sensing skin", body: "A flexible cover with touch sensors, over muscles made from a 3D lattice.", image: "/technology/robot-skin" },
          { title: "Different bodies, one design", body: "Height and build can change to suit the job.", image: "/technology/robot-group" },
        ],
      },
      {
        type: "facts",
        title: "What makes it work",
        items: [
          { title: "Three AI models", body: "One understands what it sees, one makes decisions and one moves the body." },
          { title: "Three Turing chips", body: "XPENG's own chips give IRON the power to think quickly." },
          { title: "Solid-state battery", body: "Lighter than a normal pack and made to resist heat and impact." },
          { title: "A bending spine", body: "It can lean, stretch and touch the ground." },
        ],
      },
    ],
    cta: {
      title: "Meet the cars that share its brain",
      body: "XPENG cars use the same family of AI technology. Come and try one in Accra, Takoradi or Kumasi.",
      image: "/models/g9/hero-film",
      actions: [
        { href: "/models", label: "See the models" },
        { href: "/test-drive", label: "Book a Test Drive" },
      ],
    },
    notes: [
      "This page shows XPENG technology. IRON is not offered for sale on this website.",
      testNote,
      "Pictures: XPENG.",
    ],
  },
  {
    slug: "turing-ai-chip",
    name: "Turing AI Chip",
    description: "XPENG's own AI chip: 750 TOPS, 40 cores, made for cars and robots.",
    hero: {
      title: "Turing AI Chip",
      body: "One chip, designed by XPENG, made for machines that see, think and move.",
      media: { image: "/technology/turing-chip" },
      stats: [
        { value: "750", label: "TOPS of effective computing" },
        { value: "40", label: "Processor cores" },
        { value: "30B", label: "Parameter AI models" },
      ],
      actions: [
        { href: "/models", label: "Cars that use it" },
        { href: "/technology/ai-car", label: "What it does in a car" },
      ],
    },
    intro: {
      title: "Why build your own chip?",
      body: "Most chips are made to do many things. Turing was designed for large AI models, so more of its power goes into understanding the road.",
    },
    blocks: [
      {
        type: "rail",
        title: "One chip, many machines",
        body: "The same design powers different products.",
        items: [
          { title: "Cars", body: "It handles driving assistance and the smart cabin.", image: "/models/p7-plus/sensors" },
          { title: "Robots", body: "Three chips work together inside IRON.", image: "/technology/robot-head" },
          { title: "Robotaxis", body: "XPENG's robotaxi reaches 3,000 TOPS across the vehicle.", image: "/home/news-robotaxi" },
        ],
      },
      { type: "film", title: "Quick decisions, made in the car", body: "The AI runs on board, so the car does not have to wait for the internet to react.", image: "/models/g7/sensors" },
      {
        type: "facts",
        title: "Inside the chip",
        items: [
          { title: "Made for AI", body: "Built from the start to run large AI models." },
          { title: "Its own neural processor", body: "XPENG designed the part that does the AI work." },
          { title: "30 billion parameters", body: "It can run AI models of this size inside the car." },
          { title: "40-core processor", body: "Many jobs run side by side without slowing down." },
        ],
      },
      {
        type: "slider",
        title: "Where you will find it",
        items: [
          { title: "XPENG GX", body: "Two Turing AI chips support driving and the cabin.", image: "/models/gx/parking" },
          { title: "XPENG P7+", body: "750 TOPS and 27 sensors support driving and parking.", image: "/models/p7-plus/hero" },
          { title: "XPENG G7", body: "Turing AI works in real time for driving assistance and the cabin.", image: "/models/g7/hero" },
        ],
      },
      {
        type: "facts",
        title: "Tested to car standards",
        items: [
          { title: "ASIL B", body: "The chip is certified for functional safety." },
          { title: "ASIL D safety area", body: "A separate part of the chip meets the highest ISO 26262 level." },
          { title: "AEC-Q100", body: "It passed the car industry's reliability tests for chips." },
          { title: "IATF 16949", body: "It is made under the car industry's quality rules." },
        ],
      },
    ],
    cta: {
      title: "See what it can do",
      body: "Book a drive and ask our team to show you the assistance features.",
      image: "/models/gx/front",
      actions: [
        { href: "/test-drive", label: "Book a Test Drive" },
        { href: "/models/gx", label: "Explore the GX" },
      ],
    },
    notes: [assistNote, testNote, equipmentNote, "Chip and robot pictures: XPENG."],
  },
  {
    slug: "ai-engineering",
    name: "AI Engineering",
    description: "How XPENG shares its car platforms, software and tools with other companies.",
    hero: {
      title: "AI Engineering",
      body: "XPENG shares its platforms, software and tools with car makers around the world.",
      media: { image: "/models/g7/chassis" },
      actions: [
        { href: "mailto:ai-engineering@xpeng.com", label: "Email the XPENG team" },
        { href: "https://www.xpeng.com/ai-engineering", label: "Details on xpeng.com" },
      ],
    },
    intro: {
      title: "Technology made to be shared",
      body: "Partners can take a whole vehicle platform or one part of it. XPENG engineers help with design, testing, production and after-sales care.",
    },
    blocks: [
      {
        type: "rail",
        title: "Three ways to work together",
        body: "From the full car to a single tool.",
        items: [
          { title: "Vehicle platforms", body: "Ready-made foundations for different sizes and body styles, with the electronics that connect them.", image: "/models/g7/platform" },
          { title: "Technology modules", body: "Assisted driving, AI chips, software updates, batteries and motors, each on its own.", image: "/models/g7/battery" },
          { title: "AI tools", body: "Software for tuning, factory testing and finding faults.", image: "/models/gx/handling" },
        ],
      },
      {
        type: "accordion",
        title: "What partners can use",
        items: [
          { title: "Body and structure", body: "Platforms already used in cars sold in many markets.", image: "/models/g7/frame", label: "BODY" },
          { title: "Battery cells and packs", body: "Fast-charging packs built around safety.", image: "/models/g7/battery", label: "BATTERY" },
          { title: "Electric drive", body: "Motors and range extenders in compact units.", image: "/models/g7/powertrain", label: "DRIVE" },
          { title: "Assisted driving", body: "AI models tuned together with the Turing chip.", image: "/models/g7/sensors", label: "AI" },
          { title: "Whole-car updates", body: "New software for the full vehicle, sent over the air.", image: "/models/g6/ota", label: "UPDATES" },
        ],
      },
      {
        type: "facts",
        title: "In practice: XPENG and Volkswagen",
        items: [
          { title: "2023", body: "The two groups began working together on electric cars for China." },
          { title: "Shared electronics", body: "They developed the China Electronic Architecture as one team." },
          { title: "One team", body: "Engineers from both sides worked side by side on the project." },
          { title: "March 2026", body: "The first joint model, the ID.UNYX 08, went into production in Hefei." },
        ],
      },
      { type: "film", title: "Good engineering you can feel", body: "The same platforms and tools stand behind every XPENG you can drive in Ghana.", image: "/models/g7/suspension" },
    ],
    cta: {
      title: "Have a project in mind?",
      body: "XPENG's AI Engineering team handles business partnerships directly. For cars and fleets in Ghana, talk to us.",
      image: "/models/g9/hero-film",
      actions: [
        { href: "mailto:ai-engineering@xpeng.com", label: "Email AI Engineering" },
        { href: "/contact", label: "Contact XPENG Ghana" },
      ],
    },
    notes: ["Source: XPENG AI Engineering, xpeng.com. Partnerships are handled by XPENG, not by XPENG Ghana."],
  },
];

export function getTechnologyPage(slug: string): TechnologyPage | undefined {
  return technologyPages.find((page) => page.slug === slug);
}
