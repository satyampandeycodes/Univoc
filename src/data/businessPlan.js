export const BUSINESS_PLAN_OVERVIEW = {
  title: 'Univoc Pharma Business Plan',
  subtitle: 'Joining • Bonuses • Ranks • Rewards • Royalty',
  presentedFor: 'Presented for partners and prospective members',
  summaryStats: [
    {
      value: '3',
      title: 'Joining Packages',
      description: '1,000 BV, 2,500 BV and 5,000 BV options',
    },
    {
      value: '10% + 15%',
      title: 'Direct & Matching',
      description: 'Direct bonus on your joining and matching bonus on your team',
    },
    {
      value: '8',
      title: 'Rank Reward Levels',
      description: 'Cash rewards from ₹2,500 up to ₹75 Lakh, plus tours',
    },
    {
      value: '60',
      title: 'Months of Royalty',
      description: 'Monthly royalty plus car down-payment support on qualifying ranks',
    },
  ],
}

export const JOINING_PACKAGES = [
  {
    label: 'PACKAGE 1',
    name: 'Starter',
    subtitle: 'Starter joining',
    bv: '1,000 BV',
    price: 'Awaiting company confirmation',
    priceConfirmed: false,
  },
  {
    label: 'PACKAGE 2',
    name: 'Growth',
    subtitle: 'Growth joining',
    bv: '2,500 BV',
    price: 'Awaiting company confirmation',
    priceConfirmed: false,
  },
  {
    label: 'PACKAGE 3',
    name: 'Premium',
    subtitle: 'Premium joining',
    bv: '5,000 BV',
    price: 'Awaiting company confirmation',
    priceConfirmed: false,
  },
  {
    label: 'EDUCATION',
    name: 'Education Package',
    subtitle: 'Your entry into the learning program',
    bv: '3,000 BV',
    price: '₹12,500',
    priceConfirmed: true,
    note: 'Counted toward your business volume. Helps you reach the next bonus stages.',
  },
]

export const INCOME_STREAMS_GLANCE = [
  {
    figure: '10%',
    title: 'Direct Bonus',
    description: 'On your directly joined members',
  },
  {
    figure: '15%',
    title: 'Matching Bonus',
    description: 'On matched team business',
  },
  {
    figure: '10%',
    title: 'Sponsor Matching',
    description: 'Levels 1 to 5, 10% at each level',
  },
  {
    figure: '₹1,500',
    title: 'Salary Bonus',
    description: 'For every 2 direct members, per month',
  },
  {
    figure: '₹1,250+',
    title: 'Team Level Bonus',
    description: 'Monthly bonus on team pairs, rising to ₹25.6 Lakh',
  },
  {
    figure: '₹2.5 Cr+',
    title: 'Rank & BV Rewards',
    description: 'Rank rewards, tours and business volume milestones',
  },
]

export const DIRECT_MATCHING_SPONSOR = [
  {
    bonus: 'Direct Bonus',
    rate: '10%',
    howItWorks: 'Earned when you directly bring in a new member',
  },
  {
    bonus: 'Matching Bonus',
    rate: '15%',
    howItWorks: 'Earned on matched business between your left and right teams',
  },
  {
    bonus: 'Sponsor Matching Bonus',
    rate: '10% each',
    howItWorks: 'Levels 1, 2, 3, 4 and 5 of your sponsor line',
  },
]

export const SALARY_BONUS = {
  headline: '2 directs = ₹1,500 / month',
  caption: 'Every pair of direct members keeps your salary bonus running each month.',
  points: [
    'Earn a fixed monthly amount on your direct team',
    'Works alongside Direct, Matching and Team bonuses',
    'Grows as your direct members grow',
  ],
}

export const TEAM_LEVEL_BONUS_LEFT = [
  { pairs: '20 + 10', bonus: '₹1,250' },
  { pairs: '40 + 20', bonus: '₹2,500' },
  { pairs: '80 + 40', bonus: '₹5,000' },
  { pairs: '160 + 80', bonus: '₹10,000' },
  { pairs: '320 + 160', bonus: '₹20,000' },
  { pairs: '640 + 320', bonus: '₹40,000' },
]

export const TEAM_LEVEL_BONUS_RIGHT = [
  { pairs: '1,280 + 640', bonus: '₹80,000' },
  { pairs: '2,560 + 1,280', bonus: '₹1,60,000' },
  { pairs: '5,120 + 2,560', bonus: '₹3,20,000' },
  { pairs: '10,240 + 5,120', bonus: '₹6,40,000' },
  { pairs: '20,480 + 10,240', bonus: '₹12,80,000' },
  { pairs: '40,960 + 20,480', bonus: '₹25,60,000' },
]

export const TEAM_INCOME_LADDER_LEFT = [
  { sides: '1 + 1', income: '₹1,500' },
  { sides: '2 + 2', income: '₹3,000' },
  { sides: '4 + 4', income: '₹6,000' },
  { sides: '8 + 8', income: '₹12,000' },
  { sides: '16 + 16', income: '₹24,000' },
  { sides: '32 + 32', income: '₹48,000' },
  { sides: '64 + 64', income: '₹96,000' },
]

export const TEAM_INCOME_LADDER_RIGHT = [
  { sides: '128 + 128', income: '₹1,92,000' },
  { sides: '256 + 256', income: '₹3,84,000' },
  { sides: '512 + 512', income: '₹7,68,000' },
  { sides: '1,024 + 1,024', income: '₹15,36,000' },
  { sides: '2,048 + 2,048', income: '₹30,72,000' },
]

export const RANK_REWARDS = [
  { rank: 'Rank 1', pv: '10 + 5', cash: '₹2,500', tour: '—' },
  { rank: 'Rank 2', pv: '30 + 15', cash: '₹7,500', tour: '—' },
  { rank: 'Rank 3', pv: '100 + 50', cash: '₹25,000', tour: '—' },
  { rank: 'Rank 4', pv: '300 + 150', cash: '₹75,000', tour: '—' },
  { rank: 'Rank 5', pv: '1,000 + 500', cash: '₹2,50,000', tour: 'National Tour (3D / 2N)' },
  { rank: 'Rank 6', pv: '2,000 + 1,500', cash: '₹7,50,000', tour: 'Couple Tour (3D / 2N)' },
  { rank: 'Rank 7', pv: '10,000 + 5,000', cash: '₹25,00,000', tour: 'International Tour (4D / 3N)' },
  { rank: 'Rank 8', pv: '30,000 + 15,000', cash: '₹75,00,000', tour: 'Family Tour (4D / 3N)' },
]

export const BV_MILESTONES = [
  { label: 'MILESTONE 1', target: '100K + 50K', reward: '₹2.5 Crore' },
  { label: 'MILESTONE 2', target: '300K + 150K', reward: '₹7.5 Crore' },
  { label: 'MILESTONE 3', target: '1M + 500K', reward: '₹25 Crore' },
  { label: 'MILESTONE 4', target: '3M + 1.5M', reward: '₹75 Crore' },
]

export const ROYALTY_CAR_SUPPORT = [
  {
    qualifyOn: '10,000 + 5,000',
    carDp: '₹5 Lakh',
    royalty: '₹50,000 / month',
    duration: '60 months',
  },
  {
    qualifyOn: '30,000 + 15,000',
    carDp: '₹15 Lakh',
    royalty: '₹90,000 / month',
    duration: '60 months',
  },
  {
    qualifyOn: '1,00,000 + 50,000',
    carDp: '₹40 Lakh',
    royalty: '₹1,50,000 / month',
    duration: '60 months',
  },
]

export const INCOME_SUMMARY_TABLE = [
  { stream: 'Direct Bonus', trigger: 'Direct joining', amount: '10%' },
  { stream: 'Matching Bonus', trigger: 'Team matching', amount: '15%' },
  { stream: 'Sponsor Matching', trigger: 'Levels 1 to 5', amount: '10% each level' },
  { stream: 'Salary Bonus', trigger: 'Every 2 direct members', amount: '₹1,500 / month' },
  { stream: 'Team Level Bonus', trigger: 'Team pairs (20+10 onward)', amount: '₹1,250 to ₹25,60,000 / month' },
  { stream: 'Team Income Ladder', trigger: 'Balanced 1+1 onward', amount: '₹1,500 to ₹30,72,000' },
  { stream: 'Rank Rewards', trigger: 'PV rank achieved', amount: '₹2,500 to ₹75 Lakh + tours' },
  { stream: 'BV Milestones', trigger: 'Business volume targets', amount: '₹2.5 Cr to ₹75 Cr' },
  {
    stream: 'Royalty & Car Support',
    trigger: 'Qualifying team volume',
    amount: 'Up to ₹1,50,000 / month for 60 months',
  },
  { stream: 'Education Package', trigger: 'Joining', amount: '₹12,500 (3,000 BV)' },
]

export const IMPORTANT_NOTES = [
  'Income depends on your personal effort, team activity and consistency.',
  "All bonuses, ranks, rewards and royalties are subject to the company's terms, conditions and policy.",
  'Figures in this plan are indicative and may be revised by the company from time to time.',
  'Rewards and tours are credited only after the qualifying criteria are met and verified.',
]
