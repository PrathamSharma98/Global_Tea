export const mockEvents = [
  {
    id: 1,
    headline: 'Border clashes escalate in disputed region',
    summary: 'Artillery fire exchanged along the Line of Actual Control. Both sides report minor casualties and have moved reinforcing units to the sector.',
    category: 'conflict',
    flag: '🇨🇳',
    country: 'China',
    time: '12 mins ago',
    source: 'Reuters',
    indiaImpact: true,
    threatLevel: 'HIGH'
  },
  {
    id: 2,
    headline: 'New trade tariffs announced on tech imports',
    summary: 'The administration has announced a sweeping 15% tariff on all imported semiconductor components, citing national security concerns.',
    category: 'policy',
    flag: '🇺🇸',
    country: 'USA',
    time: '1 hour ago',
    source: 'Bloomberg',
    indiaImpact: true,
    threatLevel: 'ELEVATED'
  },
  {
    id: 3,
    headline: 'Peace treaty signed in historic summit',
    summary: 'Decades of hostility formally ended as leaders sign a comprehensive peace agreement brokered by the UN.',
    category: 'diplomacy',
    flag: '🇸🇦',
    country: 'Saudi Arabia',
    time: '3 hours ago',
    source: 'Al Jazeera',
    indiaImpact: false,
    threatLevel: 'LOW'
  },
  {
    id: 4,
    headline: 'Major cyber attack targets financial sector',
    summary: 'A coordinated DDoS attack has taken several major banks offline. Security analysts suspect state-sponsored actors.',
    category: 'cyber',
    flag: '🇷🇺',
    country: 'Russia',
    time: '4 hours ago',
    source: 'CyberNews',
    indiaImpact: true,
    threatLevel: 'CRITICAL'
  },
  {
    id: 5,
    headline: 'Record inflation hits emerging markets',
    summary: 'Central banks scramble to raise interest rates as inflation hits double digits across several developing economies.',
    category: 'economy',
    flag: '🇦🇷',
    country: 'Argentina',
    time: '5 hours ago',
    source: 'Financial Times',
    indiaImpact: false,
    threatLevel: 'ELEVATED'
  },
  {
    id: 6,
    headline: 'Historic flooding displaces thousands',
    summary: 'Unprecedented rainfall over the last 48 hours has caused rivers to burst their banks, triggering mass evacuations.',
    category: 'disaster',
    flag: '🇧🇩',
    country: 'Bangladesh',
    time: '6 hours ago',
    source: 'BBC News',
    indiaImpact: true,
    threatLevel: 'HIGH'
  },
  {
    id: 7,
    headline: 'Cyber espionage campaign uncovered',
    summary: 'Security researchers have traced a multi-year espionage campaign targeting aerospace intellectual property back to a known APT group.',
    category: 'cyber',
    flag: '🇰🇵',
    country: 'North Korea',
    time: '8 hours ago',
    source: 'FireEye',
    indiaImpact: false,
    threatLevel: 'ELEVATED'
  },
  {
    id: 8,
    headline: 'Bilateral energy pact secured',
    summary: 'Long-term LNG supply contracts were finalized today, guaranteeing stable prices for the next decade.',
    category: 'diplomacy',
    flag: '🇶🇦',
    country: 'Qatar',
    time: '9 hours ago',
    source: 'Economic Times',
    indiaImpact: true,
    threatLevel: 'LOW'
  },
  {
    id: 9,
    headline: 'Massive infrastructure project breaks ground',
    summary: 'Construction begins on the new trans-continental railway, expected to slash freight times by half upon completion.',
    category: 'economy',
    flag: '🇧🇷',
    country: 'Brazil',
    time: '12 hours ago',
    source: 'Wall Street Journal',
    indiaImpact: true,
    threatLevel: 'MODERATE'
  },
  {
    id: 10,
    headline: 'Parliament passes controversial reform bill',
    summary: 'Mass protests are expected following the passing of a deeply unpopular pension reform bill late last night.',
    category: 'policy',
    flag: '🇫🇷',
    country: 'France',
    time: '14 hours ago',
    source: 'Le Monde',
    indiaImpact: false,
    threatLevel: 'HIGH'
  },
  {
    id: 11,
    headline: 'Drone strike hits critical oil refinery',
    summary: 'Global oil prices jumped 4% following a drone attack on a major refining facility. Production capacity is temporarily halved.',
    category: 'conflict',
    flag: '🇾🇪',
    country: 'Yemen',
    time: '18 hours ago',
    source: 'Reuters',
    indiaImpact: true,
    threatLevel: 'CRITICAL'
  },
  {
    id: 12,
    headline: 'New regional security dialogue initiated',
    summary: 'Foreign ministers from six nations met today to establish a new framework for maritime security cooperation.',
    category: 'diplomacy',
    flag: '🇯🇵',
    country: 'Japan',
    time: '20 hours ago',
    source: 'The Hindu',
    indiaImpact: true,
    threatLevel: 'LOW'
  }
];

export const mockBilateralRelations = [
  { country: 'USA', flag: '🇺🇸', status: 'PARTNER', latestEvent: 'Joint naval exercises concluded in Indo-Pacific', trend: 'up' },
  { country: 'China', flag: '🇨🇳', status: 'TENSE', latestEvent: 'New troops deployed near LAC', trend: 'down' },
  { country: 'Pakistan', flag: '🇵🇰', status: 'HOSTILE', latestEvent: 'Cross-border drone intercepted', trend: 'flat' },
  { country: 'Russia', flag: '🇷🇺', status: 'PARTNER', latestEvent: 'Energy supply deal renewed at discount', trend: 'up' },
  { country: 'UAE', flag: '🇦🇪', status: 'PARTNER', latestEvent: 'CEPA trade volume hits new high', trend: 'up' },
  { country: 'Israel', flag: '🇮🇱', status: 'PARTNER', latestEvent: 'Tech transfer agreement signed', trend: 'up' },
  { country: 'Bangladesh', flag: '🇧🇩', status: 'NEUTRAL', latestEvent: 'Border security discussions ongoing', trend: 'flat' },
  { country: 'Sri Lanka', flag: '🇱🇰', status: 'NEUTRAL', latestEvent: 'Financial credit line extended', trend: 'up' },
  { country: 'France', flag: '🇫🇷', status: 'PARTNER', latestEvent: 'Defense manufacturing MoU signed', trend: 'up' },
  { country: 'UK', flag: '🇬🇧', status: 'NEUTRAL', latestEvent: 'FTA negotiations enter final stage', trend: 'flat' },
  { country: 'Japan', flag: '🇯🇵', status: 'PARTNER', latestEvent: 'High-speed rail project funding approved', trend: 'up' },
  { country: 'Iran', flag: '🇮🇷', status: 'NEUTRAL', latestEvent: 'Chabahar port operations expanded', trend: 'up' },
  { country: 'Australia', flag: '🇦🇺', status: 'PARTNER', latestEvent: 'Critical minerals partnership launched', trend: 'up' },
  { country: 'Maldives', flag: '🇲🇻', status: 'TENSE', latestEvent: 'Troop withdrawal deadline extended', trend: 'down' },
  { country: 'Canada', flag: '🇨🇦', status: 'TENSE', latestEvent: 'Diplomatic row continues over allegations', trend: 'flat' },
  { country: 'Germany', flag: '🇩🇪', status: 'PARTNER', latestEvent: 'Green energy transition fund established', trend: 'up' }
];

export const mockTickerData = [
  { time: '2m', headline: 'UN Security Council emergency meeting called', category: 'diplomacy', flag: '🇺🇳' },
  { time: '14m', headline: 'Oil prices surge past $95/barrel on supply fears', category: 'economy', flag: '🌐' },
  { time: '31m', headline: 'Massive protests disrupt capital', category: 'conflict', flag: '🇫🇷' },
  { time: '45m', headline: 'Central Bank announces surprise rate hike', category: 'policy', flag: '🇬🇧' },
  { time: '1h', headline: 'Tech sector faces massive new ransomware wave', category: 'cyber', flag: '🌐' },
  { time: '1h', headline: 'Magnitude 6.8 earthquake strikes coastal region', category: 'disaster', flag: '🇮🇩' },
  { time: '2h', headline: 'Border skirmish reported; forces on high alert', category: 'conflict', flag: '🇨🇳' },
  { time: '2h', headline: 'New trade corridor agreement finalized', category: 'economy', flag: '🇮🇳' },
];

export const activeTheatres = [
  { region: 'Eastern Europe', flag: '🇺🇦', threat: 'red', intensity: 80 },
  { region: 'Middle East', flag: '🇮🇱', threat: 'red', intensity: 90 },
  { region: 'South China Sea', flag: '🇹🇼', threat: 'amber', intensity: 75 },
  { region: 'Himalayan Border', flag: '🇮🇳', threat: 'amber', intensity: 55 },
  { region: 'Horn of Africa', flag: '🇸🇩', threat: 'red', intensity: 85 },
  { region: 'Korean Peninsula', flag: '🇰🇷', threat: 'amber', intensity: 60 },
  { region: 'Sahel Region', flag: '🇲🇱', threat: 'red', intensity: 70 },
];
