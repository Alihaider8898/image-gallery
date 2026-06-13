const PHOTOS = [
  {
    id: 1,
    title: "The Quietude of Hagia Sophia",
    category: "architecture",
    description: "Shot at golden hour, the late light catches centuries of layered marble in a way that no restoration can replicate. The silence inside is startling for a building that size.",
    photographer: "Emre Yılmaz",
    location: "Istanbul, Turkey",
    camera: "Sony A7 IV · f/2.8 · 1/200s",
    year: "2023",
    src: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Moss & Morning Mist",
    category: "nature",
    description: "A two-hour hike before sunrise to reach this exact spot. The mist rarely lingers past 7 AM — the window is narrow but worth it every time.",
    photographer: "Sienna Calloway",
    location: "Dorrigo, NSW — Australia",
    camera: "Fujifilm GFX 100S · f/4 · 1/60s",
    year: "2024",
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Medina Doorways, Afternoon",
    category: "street",
    description: "Fes el-Bali has barely changed since the 13th century. The children playing football were a happy accident — I had one frame to get it right.",
    photographer: "Nadia Benali",
    location: "Fès, Morocco",
    camera: "Leica Q3 · f/1.7 · 1/500s",
    year: "2023",
    src: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "After the Market Closes",
    category: "portrait",
    description: "Forty years selling saffron on the same corner. He laughed when I showed him the photo on the back of the camera. Then asked for a print.",
    photographer: "Tariq Osei",
    location: "Jaipur, India",
    camera: "Nikon Z8 · 85mm · f/1.4",
    year: "2024",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Concrete Cathedral",
    category: "architecture",
    description: "The brutalist housing blocks of Marseille look austere in daylight. At dusk they become sculpture — the balconies read as bas-relief.",
    photographer: "Léa Marchetti",
    location: "Marseille, France",
    camera: "Canon EOS R5 · f/8 · 1/125s",
    year: "2022",
    src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Lupine Fields, Þórsmörk",
    category: "nature",
    description: "The invasive lupine has become part of Iceland's visual identity. Complicated, and undeniably beautiful — a metaphor the locals are still working through.",
    photographer: "Gunnar Sigurðsson",
    location: "Þórsmörk, Iceland",
    camera: "Sony A1 · f/5.6 · 1/400s",
    year: "2023",
    src: "https://images.unsplash.com/photo-1467377791767-c929b5dc9a23?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 7,
    title: "Rush Hour, Shibuya",
    category: "street",
    description: "Taken from the window of a Starbucks, a 1/15s shutter turns 2,000 people into a river of intentional blur. The red umbrella was luck.",
    photographer: "Yuki Tanaka",
    location: "Tokyo, Japan",
    camera: "Ricoh GR IIIx · f/2.8 · 1/15s",
    year: "2024",
    src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 8,
    title: "The Weaver of Oaxaca",
    category: "portrait",
    description: "Three generations of the same family have used this loom. The pattern she is weaving is a story — one that predates written language in this region.",
    photographer: "Camila Ríos",
    location: "Oaxaca, Mexico",
    camera: "Hasselblad X2D · f/2.8 · 1/100s",
    year: "2023",
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 9,
    title: "Pier at Low Tide",
    category: "nature",
    description: "Eight minutes of exposure at 3 AM. The coast guard vessel passed twice during the shot and left those light trails behind. Unplanned. Unforgettable.",
    photographer: "Finn O'Brien",
    location: "Dingle, Ireland",
    camera: "Nikon Z9 · f/11 · 8min",
    year: "2024",
    src: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 10,
    title: "Signal Box, Prenzlauer Berg",
    category: "architecture",
    description: "The old DDR utility structures of East Berlin are disappearing. This one had three days left before demolition. Sometimes urgency is its own kind of composition.",
    photographer: "Marta Wójcik",
    location: "Berlin, Germany",
    camera: "Leica M11 · 35mm · f/4",
    year: "2022",
    src: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 11,
    title: "Lantern Festival, Chiang Mai",
    category: "street",
    description: "Yi Peng. Ten thousand paper lanterns released in the same moment. You feel the warmth radiating from 50 metres away — a physical reminder of collective joy.",
    photographer: "Ananya Patel",
    location: "Chiang Mai, Thailand",
    camera: "Sony A7C II · f/2.0 · 1/30s",
    year: "2023",
    src: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 12,
    title: "Grandmother's Light",
    category: "portrait",
    description: "Window light, late afternoon, her kitchen in Tbilisi. She insisted on wearing her best earrings before I could lift the camera. Some subjects direct their own portraits.",
    photographer: "Nino Kvaratskhelia",
    location: "Tbilisi, Georgia",
    camera: "Fujifilm X-T5 · 56mm · f/1.8",
    year: "2024",
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80&auto=format&fit=crop"
  },
];

