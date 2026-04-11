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
];

export const mockTickerData = [
  { time: '2m', headline: 'UN Security Council emergency meeting called', category: 'diplomacy', flag: '🇺🇳' },
  { time: '14m', headline: 'Oil prices surge past $95/barrel on supply fears', category: 'economy', flag: '🌐' },
  { time: '31m', headline: 'Massive protests disrupt capital', category: 'conflict', flag: '🇫🇷' },
  { time: '45m', headline: 'Central Bank announces surprise rate hike', category: 'policy', flag: '🇬🇧' },
];

export const activeTheatres = [
  { region: 'Eastern Europe', flag: '🇺🇦', threat: 'red', intensity: 80 },
  { region: 'Middle East', flag: '🇮🇱', threat: 'red', intensity: 90 },
  { region: 'South China Sea', flag: '🇹🇼', threat: 'amber', intensity: 65 },
  { region: 'Himalayan Border', flag: '🇮🇳', threat: 'amber', intensity: 45 },
  { region: 'Horn of Africa', flag: '🇸🇩', threat: 'red', intensity: 75 },
];
