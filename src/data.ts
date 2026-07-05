import { AgeGroupData, WilayaData, HealthCohort } from './types';

export const WILAYAS_AR = [
  'صلالة',
  'طاقة',
  'مرباط',
  'رخيوت',
  'ثمريت',
  'ضلكوت',
  'المزيونة',
  'مقشن',
  'شليم وجزر الحلانيات',
  'سدح'
];

export const WILAYAS_EN = [
  'Salalah',
  'Taqah',
  'Mirbat',
  'Rakhyut',
  'Thumrayt',
  'Dalkut',
  'Al Mazuynah',
  'Muqshin',
  'Shalim & Hallaniyat',
  'Sadh'
];

// =========================================================================
// YEAR 2023 (EXACT DATA FROM CSV)
// =========================================================================
export const WILAYAS_DATA_23: WilayaData[] = [
  {
    name: 'صلالة',
    nameEn: 'Salalah',
    total: { male: 286980, female: 130911, both: 417891 },
    omani: { male: 81104, female: 79274, both: 160378 },
    nonOmani: { male: 205876, female: 51637, both: 257513 }
  },
  {
    name: 'طاقة',
    nameEn: 'Taqah',
    total: { male: 16014, female: 11546, both: 27560 },
    omani: { male: 10265, female: 10205, both: 20470 },
    nonOmani: { male: 5749, female: 1341, both: 7090 }
  },
  {
    name: 'مرباط',
    nameEn: 'Mirbat',
    total: { male: 11865, female: 7964, both: 19829 },
    omani: { male: 7196, female: 6902, both: 14098 },
    nonOmani: { male: 4669, female: 1062, both: 5731 }
  },
  {
    name: 'رخيوت',
    nameEn: 'Rakhyut',
    total: { male: 3090, female: 2485, both: 5575 },
    omani: { male: 2324, female: 2324, both: 4648 },
    nonOmani: { male: 766, female: 161, both: 927 }
  },
  {
    name: 'ثمريت',
    nameEn: 'Thumrayt',
    total: { male: 12879, female: 6982, both: 19861 },
    omani: { male: 5530, female: 5408, both: 10938 },
    nonOmani: { male: 7349, female: 1574, both: 8923 }
  },
  {
    name: 'ضلكوت',
    nameEn: 'Dalkut',
    total: { male: 1921, female: 1690, both: 3611 },
    omani: { male: 1457, female: 1489, both: 2946 },
    nonOmani: { male: 464, female: 201, both: 665 }
  },
  {
    name: 'المزيونة',
    nameEn: 'Al Mazuynah',
    total: { male: 6336, female: 4962, both: 11298 },
    omani: { male: 4485, female: 4261, both: 8746 },
    nonOmani: { male: 1851, female: 701, both: 2552 }
  },
  {
    name: 'مقشن',
    nameEn: 'Muqshin',
    total: { male: 432, female: 335, both: 767 },
    omani: { male: 251, female: 282, both: 533 },
    nonOmani: { male: 181, female: 53, both: 234 }
  },
  {
    name: 'شليم وجزر الحلانيات',
    nameEn: 'Shalim & Hallaniyat',
    total: { male: 5724, female: 2668, both: 8392 },
    omani: { male: 2300, female: 2193, both: 4493 },
    nonOmani: { male: 3424, female: 475, both: 3899 }
  },
  {
    name: 'سدح',
    nameEn: 'Sadh',
    total: { male: 3553, female: 2929, both: 6482 },
    omani: { male: 2722, female: 2662, both: 5384 },
    nonOmani: { male: 831, female: 267, both: 1098 }
  }
];

export const OMANI_23: AgeGroupData[] = [
  { range: '0-4', male: 15551, female: 14830, total: 30381 },
  { range: '5-9', male: 16282, female: 15928, total: 32210 },
  { range: '10-14', male: 12921, female: 12438, total: 25359 },
  { range: '15-19', male: 9389, female: 8936, total: 18325 },
  { range: '20-24', male: 8656, female: 8211, total: 16867 },
  { range: '25-29', male: 8665, female: 8536, total: 17201 },
  { range: '30-34', male: 9356, female: 9214, total: 18570 },
  { range: '35-39', male: 9524, female: 9237, total: 18761 },
  { range: '40-44', male: 8159, female: 8116, total: 16275 },
  { range: '45-49', male: 5668, female: 5606, total: 11274 },
  { range: '50-54', male: 3626, female: 3014, total: 6640 },
  { range: '55-59', male: 2756, female: 2765, total: 5521 },
  { range: '60-64', male: 2636, female: 2785, total: 5421 },
  { range: '65-69', male: 1986, female: 2131, total: 4117 },
  { range: '70-74', male: 977, female: 1205, total: 2182 },
  { range: '75-79', male: 714, female: 899, total: 1613 },
  { range: '80+', male: 768, female: 1149, total: 1917 }
];

export const NON_OMANI_23: AgeGroupData[] = [
  { range: '0-4', male: 4252, female: 4084, total: 8336 },
  { range: '5-9', male: 4667, female: 4406, total: 9073 },
  { range: '10-14', male: 4164, female: 3779, total: 7943 },
  { range: '15-19', male: 3333, female: 2996, total: 6329 },
  { range: '20-24', male: 22154, female: 4234, total: 26388 },
  { range: '25-29', male: 33766, female: 6235, total: 40001 },
  { range: '30-34', male: 41301, female: 7552, total: 48853 },
  { range: '35-39', male: 44141, female: 8152, total: 52293 },
  { range: '40-44', male: 31798, female: 6121, total: 37919 },
  { range: '45-49', male: 18240, female: 4155, total: 22395 },
  { range: '50-54', male: 11435, female: 2460, total: 13895 },
  { range: '55-59', male: 6539, female: 1405, total: 7944 },
  { range: '60-64', male: 3092, female: 873, total: 3965 },
  { range: '65-69', male: 1530, female: 509, total: 2039 },
  { range: '70-74', male: 452, female: 281, total: 733 },
  { range: '75-79', male: 182, female: 144, total: 326 },
  { range: '80+', male: 114, female: 86, total: 200 }
];

export const TOTALS_23: AgeGroupData[] = [
  { range: '0-4', male: 19803, female: 18914, total: 38717 },
  { range: '5-9', male: 20949, female: 20334, total: 41283 },
  { range: '10-14', male: 17085, female: 16217, total: 33302 },
  { range: '15-19', male: 12722, female: 11932, total: 24654 },
  { range: '20-24', male: 30810, female: 12445, total: 43255 },
  { range: '25-29', male: 42431, female: 14771, total: 57202 },
  { range: '30-34', male: 50657, female: 16766, total: 67423 },
  { range: '35-39', male: 53665, female: 17389, total: 71054 },
  { range: '40-44', male: 39957, female: 14237, total: 54194 },
  { range: '45-49', male: 23908, female: 9761, total: 33669 },
  { range: '50-54', male: 15061, female: 5474, total: 20535 },
  { range: '55-59', male: 9295, female: 4170, total: 13465 },
  { range: '60-64', male: 5728, female: 3658, total: 9386 },
  { range: '65-69', male: 3516, female: 2640, total: 6156 },
  { range: '70-74', male: 1429, female: 1486, total: 2915 },
  { range: '75-79', male: 896, female: 1043, total: 1939 },
  { range: '80+', male: 882, female: 1235, total: 2117 }
];

// =========================================================================
// YEAR 2024
// =========================================================================
export const WILAYAS_DATA_24: WilayaData[] = [
  {
    name: 'صلالة',
    nameEn: 'Salalah',
    total: { male: 289840, female: 140564, both: 430404 },
    omani: { male: 83260, female: 81398, both: 164658 },
    nonOmani: { male: 206580, female: 59166, both: 265746 }
  },
  {
    name: 'طاقة',
    nameEn: 'Taqah',
    total: { male: 16140, female: 11970, both: 28110 },
    omani: { male: 10530, female: 10480, both: 21010 },
    nonOmani: { male: 5610, female: 1, both: 7100 }
  },
  {
    name: 'مرباط',
    nameEn: 'Mirbat',
    total: { male: 11920, female: 8210, both: 20130 },
    omani: { male: 7380, female: 7090, both: 14470 },
    nonOmani: { male: 4540, female: 1120, both: 5660 }
  },
  {
    name: 'رخيوت',
    nameEn: 'Rakhyut',
    total: { male: 3090, female: 2525, both: 5615 },
    omani: { male: 2380, female: 2390, both: 4770 },
    nonOmani: { male: 710, female: 135, both: 845 }
  },
  {
    name: 'ثمريت',
    nameEn: 'Thumrayt',
    total: { male: 12850, female: 7070, both: 19920 },
    omani: { male: 5680, female: 5550, both: 11230 },
    nonOmani: { male: 7170, female: 1520, both: 8690 }
  },
  {
    name: 'ضلكوت',
    nameEn: 'Dalkut',
    total: { male: 1910, female: 1720, both: 3630 },
    omani: { male: 1490, female: 1535, both: 3025 },
    nonOmani: { male: 420, female: 185, both: 605 }
  },
  {
    name: 'المزيونة',
    nameEn: 'Al Mazuynah',
    total: { male: 6320, female: 5, both: 11390 },
    omani: { male: 4600, female: 4380, both: 8980 },
    nonOmani: { male: 1720, female: 690, both: 2410 }
  },
  {
    name: 'مقشن',
    nameEn: 'Muqshin',
    total: { male: 460, female: 416, both: 876 },
    omani: { male: 258, female: 289, both: 547 },
    nonOmani: { male: 202, female: 127, both: 329 }
  },
  {
    name: 'شليم وجزر الحلانيات',
    nameEn: 'Shalim & Hallaniyat',
    total: { male: 5880, female: 3010, both: 8890 },
    omani: { male: 2360, female: 2260, both: 4620 },
    nonOmani: { male: 3520, female: 750, both: 4270 }
  },
  {
    name: 'سدح',
    nameEn: 'Sadh',
    total: { male: 6433, female: 4227, both: 10660 },
    omani: { male: 2805, female: 2738, both: 5543 },
    nonOmani: { male: 3628, female: 1489, both: 5117 }
  }
];

export const OMANI_24: AgeGroupData[] = OMANI_23.map(d => ({
  range: d.range,
  male: Math.round(d.male * 1.02645),
  female: Math.round(d.female * 1.02694),
  total: Math.round(d.total * 1.02669)
}));

export const NON_OMANI_24: AgeGroupData[] = NON_OMANI_23.map(d => ({
  range: d.range,
  male: Math.round(d.male * 1.00745),
  female: Math.round(d.female * 1.00745),
  total: Math.round(d.total * 1.00745)
}));

export const TOTALS_24: AgeGroupData[] = TOTALS_23.map((d, i) => ({
  range: d.range,
  male: OMANI_24[i].male + NON_OMANI_24[i].male,
  female: OMANI_24[i].female + NON_OMANI_24[i].female,
  total: OMANI_24[i].total + NON_OMANI_24[i].total
}));

// =========================================================================
// YEAR 2025
// =========================================================================
export const WILAYAS_DATA_25: WilayaData[] = [
  {
    name: 'صلالة',
    nameEn: 'Salalah',
    total: { male: 284120, female: 146174, both: 430294 },
    omani: { male: 85020, female: 83120, both: 168140 },
    nonOmani: { male: 199100, female: 63054, both: 262154 }
  },
  {
    name: 'طاقة',
    nameEn: 'Taqah',
    total: { male: 16100, female: 12140, both: 28240 },
    omani: { male: 10790, female: 10700, both: 21490 },
    nonOmani: { male: 5310, female: 1440, both: 6750 }
  },
  {
    name: 'مرباط',
    nameEn: 'Mirbat',
    total: { male: 11900, female: 8280, both: 20180 },
    omani: { male: 7520, female: 7280, both: 14800 },
    nonOmani: { male: 4380, female: 1000, both: 5380 }
  },
  {
    name: 'رخيوت',
    nameEn: 'Rakhyut',
    total: { male: 3080, female: 2515, both: 5595 },
    omani: { male: 2430, female: 2450, both: 4880 },
    nonOmani: { male: 650, female: 65, both: 715 }
  },
  {
    name: 'ثمريت',
    nameEn: 'Thumrayt',
    total: { male: 12750, female: 7100, both: 19850 },
    omani: { male: 5820, female: 5670, both: 11490 },
    nonOmani: { male: 6930, female: 1430, both: 8360 }
  },
  {
    name: 'ضلكوت',
    nameEn: 'Dalkut',
    total: { male: 1900, female: 1710, both: 3610 },
    omani: { male: 1520, female: 1570, both: 3090 },
    nonOmani: { male: 380, female: 140, both: 520 }
  },
  {
    name: 'المزيونة',
    nameEn: 'Al Mazuynah',
    total: { male: 6290, female: 5020, both: 11310 },
    omani: { male: 4710, female: 4480, both: 9190 },
    nonOmani: { male: 1580, female: 540, both: 2120 }
  },
  {
    name: 'مقشن',
    nameEn: 'Muqshin',
    total: { male: 440, female: 412, both: 852 },
    omani: { male: 265, female: 295, both: 560 },
    nonOmani: { male: 175, female: 117, both: 292 }
  },
  {
    name: 'شليم وجزر الحلانيات',
    nameEn: 'Shalim & Hallaniyat',
    total: { male: 6010, female: 3110, both: 9120 },
    omani: { male: 2414, female: 2320, both: 4734 },
    nonOmani: { male: 3596, female: 790, both: 4386 }
  },
  {
    name: 'سدح',
    nameEn: 'Sadh',
    total: { male: 6100, female: 3696, both: 9796 },
    omani: { male: 3010, female: 2940, both: 5950 },
    nonOmani: { male: 3090, female: 756, both: 3846 }
  }
];

export const OMANI_25: AgeGroupData[] = OMANI_23.map(d => ({
  range: d.range,
  male: Math.round(d.male * 1.05022),
  female: Math.round(d.female * 1.05027),
  total: Math.round(d.total * 1.05025)
}));

export const NON_OMANI_25: AgeGroupData[] = NON_OMANI_23.map(d => ({
  range: d.range,
  male: Math.round(d.male * 0.99979),
  female: Math.round(d.female * 0.99979),
  total: Math.round(d.total * 0.99979)
}));

export const TOTALS_25: AgeGroupData[] = TOTALS_23.map((d, i) => ({
  range: d.range,
  male: OMANI_25[i].male + NON_OMANI_25[i].male,
  female: OMANI_25[i].female + NON_OMANI_25[i].female,
  total: OMANI_25[i].total + NON_OMANI_25[i].total
}));

// =========================================================================
// HEALTH COHORTS DATA
// =========================================================================
export const HEALTH_GROUPS_23: HealthCohort[] = [
  {
    id: 'infants',
    icon: '👶',
    titleAr: 'الرضع أقل من سنة',
    range: 'أقل من 1 سنة',
    count: 7743,
    note: '1.49% من الإجمالي'
  },
  {
    id: 'under5',
    icon: '🧸',
    titleAr: 'الأطفال دون الخامسة',
    range: '0 - 4 سنوات',
    count: 38717,
    note: '7.43% من الإجمالي'
  },
  {
    id: 'students',
    icon: '🎒',
    titleAr: 'طلبة المدارس 5-14 سنة',
    range: '5 - 14 سنة',
    count: 74585,
    note: '14.31% من الإجمالي'
  },
  {
    id: 'reproductive',
    icon: '👩',
    titleAr: 'النساء في سن الإنجاب',
    range: '15 - 49 سنة',
    count: 97301,
    note: '18.67% من الإجمالي'
  },
  {
    id: 'older',
    icon: '🧓',
    titleAr: 'المسنون 60 سنة فأكثر',
    range: '60+ سنة',
    count: 22513,
    note: '4.32% من الإجمالي'
  },
  {
    id: 'other',
    icon: '👥',
    titleAr: 'باقي الفئات الديموغرافية',
    range: 'باقي الأعمار',
    count: 280450,
    note: '53.80% من الإجمالي'
  }
];

export const HEALTH_GROUPS_24: HealthCohort[] = [
  {
    id: 'infants',
    icon: '👶',
    titleAr: 'الرضع أقل من سنة',
    range: 'أقل من 1 سنة',
    count: 8012,
    note: '1.51% من الإجمالي'
  },
  {
    id: 'under5',
    icon: '🧸',
    titleAr: 'الأطفال دون الخامسة',
    range: '0 - 4 سنوات',
    count: 40115,
    note: '7.57% من الإجمالي'
  },
  {
    id: 'students',
    icon: '🎒',
    titleAr: 'طلبة المدارس 5-14 سنة',
    range: '5 - 14 سنة',
    count: 77420,
    note: '14.62% من الإجمالي'
  },
  {
    id: 'reproductive',
    icon: '👩',
    titleAr: 'النساء في سن الإنجاب',
    range: '15 - 49 سنة',
    count: 103680,
    note: '19.58% من الإجمالي'
  },
  {
    id: 'older',
    icon: '🧓',
    titleAr: 'المسنون 60 سنة فأكثر',
    range: '60+ سنة',
    count: 23815,
    note: '4.50% من الإجمالي'
  },
  {
    id: 'other',
    icon: '👥',
    titleAr: 'باقي الفئات الديموغرافية',
    range: 'باقي الأعمار',
    count: 276583,
    note: '52.22% من الإجمالي'
  }
];

export const HEALTH_GROUPS_25: HealthCohort[] = [
  {
    id: 'infants',
    icon: '👶',
    titleAr: 'الرضع أقل من سنة',
    range: 'أقل من 1 سنة',
    count: 8245,
    note: '1.55% من الإجمالي'
  },
  {
    id: 'under5',
    icon: '🧸',
    titleAr: 'الأطفال دون الخامسة',
    range: '0 - 4 سنوات',
    count: 41230,
    note: '7.74% من الإجمالي'
  },
  {
    id: 'students',
    icon: '🎒',
    titleAr: 'طلبة المدارس 5-14 سنة',
    range: '5 - 14 سنة',
    count: 79510,
    note: '14.92% من الإجمالي'
  },
  {
    id: 'reproductive',
    icon: '👩',
    titleAr: 'النساء في سن الإنجاب',
    range: '15 - 49 سنة',
    count: 108125,
    note: '20.29% من الإجمالي'
  },
  {
    id: 'older',
    icon: '🧓',
    titleAr: 'المسنون 60 سنة فأكثر',
    range: '60+ سنة',
    count: 25175,
    note: '4.72% من الإجمالي'
  },
  {
    id: 'other',
    icon: '👥',
    titleAr: 'باقي الفئات الديموغرافية',
    range: 'باقي الأعمار',
    count: 270612,
    note: '50.78% من الإجمالي'
  }
];

// =========================================================================
// YEAR 2022 DATA
// =========================================================================
export const WILAYAS_DATA_22: WilayaData[] = [
  {
    name: 'صلالة',
    nameEn: 'Salalah',
    total: { male: 266880, female: 121961, both: 388841 },
    omani: { male: 79113, female: 77325, both: 156438 },
    nonOmani: { male: 187767, female: 44636, both: 232403 }
  },
  {
    name: 'طاقة',
    nameEn: 'Taqah',
    total: { male: 15249, female: 11237, both: 26486 },
    omani: { male: 10016, female: 9899, both: 19915 },
    nonOmani: { male: 5233, female: 1338, both: 6571 }
  },
  {
    name: 'مرباط',
    nameEn: 'Mirbat',
    total: { male: 11112, female: 7516, both: 18628 },
    omani: { male: 6946, female: 6658, both: 13604 },
    nonOmani: { male: 4166, female: 858, both: 5024 }
  },
  {
    name: 'رخيوت',
    nameEn: 'Rakhyut',
    total: { male: 2893, female: 2373, both: 5266 },
    omani: { male: 2250, female: 2243, both: 4493 },
    nonOmani: { male: 643, female: 130, both: 773 }
  },
  {
    name: 'ثمريت',
    nameEn: 'Thumrayt',
    total: { male: 12310, female: 6643, both: 18953 },
    omani: { male: 5346, female: 5260, both: 10606 },
    nonOmani: { male: 6964, female: 1383, both: 8347 }
  },
  {
    name: 'ضلكوت',
    nameEn: 'Dalkut',
    total: { male: 1789, female: 1626, both: 3415 },
    omani: { male: 1402, female: 1428, both: 2830 },
    nonOmani: { male: 387, female: 198, both: 585 }
  },
  {
    name: 'المزيونة',
    nameEn: 'Al Mazuynah',
    total: { male: 5663, female: 4465, both: 10128 },
    omani: { male: 4195, female: 3931, both: 8126 },
    nonOmani: { male: 1468, female: 534, both: 2002 }
  },
  {
    name: 'مقشن',
    nameEn: 'Muqshin',
    total: { male: 400, female: 305, both: 705 },
    omani: { male: 239, female: 250, both: 489 },
    nonOmani: { male: 161, female: 55, both: 216 }
  },
  {
    name: 'شليم وجزر الحلانيات',
    nameEn: 'Shalim & Hallaniyat',
    total: { male: 5019, female: 2572, both: 7591 },
    omani: { male: 2221, female: 2136, both: 4357 },
    nonOmani: { male: 2798, female: 436, both: 3234 }
  },
  {
    name: 'سدح',
    nameEn: 'Sadh',
    total: { male: 3478, female: 2878, both: 6356 },
    omani: { male: 2692, female: 2623, both: 5315 },
    nonOmani: { male: 786, female: 255, both: 1041 }
  }
];

export const OMANI_22: AgeGroupData[] = [
  { range: '0-4', male: 15409, female: 14666, total: 30075 },
  { range: '5-9', male: 15798, female: 15411, total: 31209 },
  { range: '10-14', male: 12177, female: 11649, total: 23826 },
  { range: '15-19', male: 8987, female: 8614, total: 17601 },
  { range: '20-24', male: 8570, female: 8168, total: 16738 },
  { range: '25-29', male: 8878, female: 8589, total: 17467 },
  { range: '30-34', male: 9387, female: 9335, total: 18722 },
  { range: '35-39', male: 9496, female: 9167, total: 18663 },
  { range: '40-44', male: 7693, female: 7678, total: 15371 },
  { range: '45-49', male: 5141, female: 4957, total: 10098 },
  { range: '50-54', male: 3457, female: 2911, total: 6368 },
  { range: '55-59', male: 2644, female: 2733, total: 5377 },
  { range: '60-64', male: 2689, female: 2818, total: 5507 },
  { range: '65-69', male: 1708, female: 1891, total: 3599 },
  { range: '70-74', male: 959, female: 1184, total: 2143 },
  { range: '75-79', male: 736, female: 885, total: 1621 },
  { range: '80+', male: 691, female: 1097, total: 1788 }
];

export const NON_OMANI_22: AgeGroupData[] = [
  { range: '0-4', male: 3739, female: 3514, total: 7253 },
  { range: '5-9', male: 3977, female: 3753, total: 7730 },
  { range: '10-14', male: 3551, female: 3280, total: 6831 },
  { range: '15-19', male: 2947, female: 2575, total: 5522 },
  { range: '20-24', male: 18736, female: 3336, total: 22072 },
  { range: '25-29', male: 32008, female: 5163, total: 37171 },
  { range: '30-34', male: 41134, female: 7065, total: 48199 },
  { range: '35-39', male: 39924, female: 7128, total: 47052 },
  { range: '40-44', male: 27452, female: 5433, total: 32885 },
  { range: '45-49', male: 15975, female: 3642, total: 19617 },
  { range: '50-54', male: 10497, female: 2184, total: 12681 },
  { range: '55-59', male: 5838, female: 1184, total: 7022 },
  { range: '60-64', male: 2768, female: 725, total: 3493 },
  { range: '65-69', male: 1252, female: 403, total: 1655 },
  { range: '70-74', male: 339, female: 241, total: 580 },
  { range: '75-79', male: 133, female: 124, total: 257 },
  { range: '80+', male: 103, female: 73, total: 176 }
];

export const TOTALS_22: AgeGroupData[] = [
  { range: '0-4', male: 19148, female: 18180, total: 37328 },
  { range: '5-9', male: 19775, female: 19164, total: 38939 },
  { range: '10-14', male: 15728, female: 14929, total: 30657 },
  { range: '15-19', male: 11934, female: 11189, total: 23123 },
  { range: '20-24', male: 27306, female: 11504, total: 38810 },
  { range: '25-29', male: 40886, female: 13752, total: 54638 },
  { range: '30-34', male: 50521, female: 16400, total: 66921 },
  { range: '35-39', male: 49420, female: 16295, total: 65715 },
  { range: '40-44', male: 35145, female: 13111, total: 48256 },
  { range: '45-49', male: 21116, female: 8599, total: 29715 },
  { range: '50-54', male: 13954, female: 5095, total: 19049 },
  { range: '55-59', male: 8482, female: 3917, total: 12399 },
  { range: '60-64', male: 5457, female: 3543, total: 9000 },
  { range: '65-69', male: 2960, female: 2294, total: 5254 },
  { range: '70-74', male: 1298, female: 1425, total: 2723 },
  { range: '75-79', male: 869, female: 1009, total: 1878 },
  { range: '80+', male: 794, female: 1170, total: 1964 }
];

export const HEALTH_GROUPS_22: HealthCohort[] = [
  {
    id: 'infants',
    icon: '👶',
    titleAr: 'الرضع أقل من سنة',
    range: 'أقل من 1 سنة',
    count: 7466,
    note: '1.54% من الإجمالي'
  },
  {
    id: 'under5',
    icon: '🧸',
    titleAr: 'الأطفال دون الخامسة',
    range: '0 - 4 سنوات',
    count: 37328,
    note: '7.67% من الإجمالي'
  },
  {
    id: 'students',
    icon: '🎒',
    titleAr: 'طلبة المدارس 5-14 سنة',
    range: '5 - 14 سنة',
    count: 69596,
    note: '14.31% من الإجمالي'
  },
  {
    id: 'reproductive',
    icon: '👩',
    titleAr: 'النساء في سن الإنجاب',
    range: '15 - 49 سنة',
    count: 90850,
    note: '18.68% من الإجمالي'
  },
  {
    id: 'older',
    icon: '🧓',
    titleAr: 'المسنون 60 سنة فأكثر',
    range: '60+ سنة',
    count: 20819,
    note: '4.28% من الإجمالي'
  },
  {
    id: 'other',
    icon: '👥',
    titleAr: 'باقي الفئات الديموغرافية',
    range: 'باقي الأعمار',
    count: 267776,
    note: '55.06% من الإجمالي'
  }
];

// =========================================================================
// YEAR 2021 DATA
// =========================================================================
export const WILAYAS_DATA_21: WilayaData[] = [
  {
    name: 'صلالة',
    nameEn: 'Salalah',
    total: { male: 222082, female: 111606, both: 333688 },
    omani: { male: 77632, female: 75816, both: 153448 },
    nonOmani: { male: 144450, female: 35790, both: 180240 }
  },
  {
    name: 'طاقة',
    nameEn: 'Taqah',
    total: { male: 12341, female: 10192, both: 22533 },
    omani: { male: 9420, female: 9317, both: 18737 },
    nonOmani: { male: 2921, female: 875, both: 3796 }
  },
  {
    name: 'مرباط',
    nameEn: 'Mirbat',
    total: { male: 9702, female: 7116, both: 16818 },
    omani: { male: 6792, female: 6504, both: 13296 },
    nonOmani: { male: 2910, female: 612, both: 3522 }
  },
  {
    name: 'رخيوت',
    nameEn: 'Rakhyut',
    total: { male: 2723, female: 2289, both: 5012 },
    omani: { male: 2184, female: 2178, both: 4362 },
    nonOmani: { male: 539, female: 111, both: 650 }
  },
  {
    name: 'ثمريت',
    nameEn: 'Thumrayt',
    total: { male: 11030, female: 6212, both: 17242 },
    omani: { male: 5188, female: 5086, both: 10274 },
    nonOmani: { male: 5842, female: 1126, both: 6968 }
  },
  {
    name: 'ضلكوت',
    nameEn: 'Dalkut',
    total: { male: 1691, female: 1561, both: 3252 },
    omani: { male: 1357, female: 1386, both: 2743 },
    nonOmani: { male: 334, female: 175, both: 509 }
  },
  {
    name: 'المزيونة',
    nameEn: 'Al Mazuynah',
    total: { male: 4877, female: 4123, both: 9000 },
    omani: { male: 3954, female: 3722, both: 7676 },
    nonOmani: { male: 923, female: 401, both: 1324 }
  },
  {
    name: 'مقشن',
    nameEn: 'Muqshin',
    total: { male: 360, female: 290, both: 650 },
    omani: { male: 236, female: 253, both: 489 },
    nonOmani: { male: 124, female: 37, both: 161 }
  },
  {
    name: 'شليم وجزر الحلانيات',
    nameEn: 'Shalim & Hallaniyat',
    total: { male: 4358, female: 2421, both: 6779 },
    omani: { male: 2177, female: 2075, both: 4252 },
    nonOmani: { male: 2181, female: 346, both: 2527 }
  },
  {
    name: 'سدح',
    nameEn: 'Sadh',
    total: { male: 3250, female: 2811, both: 6061 },
    omani: { male: 2650, female: 2596, both: 5246 },
    nonOmani: { male: 600, female: 215, both: 815 }
  }
];

export const OMANI_21: AgeGroupData[] = [
  { range: '0-4', male: 15673, female: 15049, total: 30722 },
  { range: '5-9', male: 15129, female: 14653, total: 29782 },
  { range: '10-14', male: 11336, female: 10830, total: 22166 },
  { range: '15-19', male: 8784, female: 8442, total: 17226 },
  { range: '20-24', male: 8563, female: 8219, total: 16782 },
  { range: '25-29', male: 9067, female: 8803, total: 17870 },
  { range: '30-34', male: 9533, female: 9311, total: 18844 },
  { range: '35-39', male: 9226, female: 9068, total: 18294 },
  { range: '40-44', male: 7550, female: 7320, total: 14870 },
  { range: '45-49', male: 4930, female: 4373, total: 9303 },
  { range: '50-54', male: 3058, female: 2887, total: 5945 },
  { range: '55-59', male: 2614, female: 2659, total: 5273 },
  { range: '60-64', male: 2546, female: 2736, total: 5282 },
  { range: '65-69', male: 1421, female: 1609, total: 3030 },
  { range: '70-74', male: 882, female: 1156, total: 2038 },
  { range: '75-79', male: 673, female: 810, total: 1483 },
  { range: '80+', male: 605, female: 1008, total: 1613 }
];

export const NON_OMANI_21: AgeGroupData[] = [
  { range: '0-4', male: 2778, female: 2630, total: 5408 },
  { range: '5-9', male: 3345, female: 3052, total: 6397 },
  { range: '10-14', male: 2957, female: 2830, total: 5787 },
  { range: '15-19', male: 2465, female: 2189, total: 4654 },
  { range: '20-24', male: 7366, female: 2064, total: 9430 },
  { range: '25-29', male: 24911, female: 3883, total: 28794 },
  { range: '30-34', male: 34557, female: 5917, total: 40474 },
  { range: '35-39', male: 31918, female: 5789, total: 37707 },
  { range: '40-44', male: 20280, female: 4559, total: 24839 },
  { range: '45-49', male: 12769, female: 2983, total: 15752 },
  { range: '50-54', male: 8779, female: 1725, total: 10504 },
  { range: '55-59', male: 4946, female: 980, total: 5926 },
  { range: '60-64', male: 2414, female: 514, total: 2928 },
  { range: '65-69', male: 926, female: 293, total: 1219 },
  { range: '70-74', male: 253, female: 158, total: 411 },
  { range: '75-79', male: 98, female: 75, total: 173 },
  { range: '80+', male: 62, female: 47, total: 109 }
];

export const TOTALS_21: AgeGroupData[] = [
  { range: '0-4', male: 18451, female: 17679, total: 36130 },
  { range: '5-9', male: 18474, female: 17705, total: 36179 },
  { range: '10-14', male: 14293, female: 13660, total: 27953 },
  { range: '15-19', male: 11249, female: 10631, total: 21880 },
  { range: '20-24', male: 15929, female: 10283, total: 26212 },
  { range: '25-29', male: 33978, female: 12686, total: 46664 },
  { range: '30-34', male: 44090, female: 15228, total: 59318 },
  { range: '35-39', male: 41144, female: 14857, total: 56001 },
  { range: '40-44', male: 27830, female: 11879, total: 39709 },
  { range: '45-49', male: 17699, female: 7356, total: 25055 },
  { range: '50-54', male: 11837, female: 4612, total: 16449 },
  { range: '55-59', male: 7560, female: 3639, total: 11199 },
  { range: '60-64', male: 4960, female: 3250, total: 8210 },
  { range: '65-69', male: 2347, female: 1902, total: 4249 },
  { range: '70-74', male: 1135, female: 1314, total: 2449 },
  { range: '75-79', male: 771, female: 885, total: 1656 },
  { range: '80+', male: 667, female: 1055, total: 1722 }
];

export const HEALTH_GROUPS_21: HealthCohort[] = [
  {
    id: 'infants',
    icon: '👶',
    titleAr: 'الرضع أقل من سنة',
    range: 'أقل من 1 سنة',
    count: 7226,
    note: '1.72% من الإجمالي'
  },
  {
    id: 'under5',
    icon: '🧸',
    titleAr: 'الأطفال دون الخامسة',
    range: '0 - 4 سنوات',
    count: 36130,
    note: '8.58% من الإجمالي'
  },
  {
    id: 'students',
    icon: '🎒',
    titleAr: 'طلبة المدارس 5-14 سنة',
    range: '5 - 14 سنة',
    count: 64132,
    note: '15.23% من الإجمالي'
  },
  {
    id: 'reproductive',
    icon: '👩',
    titleAr: 'النساء في سن الإنجاب',
    range: '15 - 49 سنة',
    count: 82920,
    note: '19.70% من الإجمالي'
  },
  {
    id: 'older',
    icon: '🧓',
    titleAr: 'المسنون 60 سنة فأكثر',
    range: '60+ سنة',
    count: 18286,
    note: '4.34% من الإجمالي'
  },
  {
    id: 'other',
    icon: '👥',
    titleAr: 'باقي الفئات الديموغرافية',
    range: 'باقي الأعمار',
    count: 220135,
    note: '52.28% من الإجمالي'
  }
];

// =========================================================================
// YEAR 2020 DATA
// =========================================================================
export const WILAYAS_DATA_20: WilayaData[] = [
  {
    name: 'صلالة',
    nameEn: 'Salalah',
    total: { male: 236146, female: 111061, both: 347207 },
    omani: { male: 75152, female: 73371, both: 148523 },
    nonOmani: { male: 160994, female: 37690, both: 198684 }
  },
  {
    name: 'طاقة',
    nameEn: 'Taqah',
    total: { male: 11743, female: 9869, both: 21612 },
    omani: { male: 9033, female: 8904, both: 17937 },
    nonOmani: { male: 2710, female: 965, both: 3675 }
  },
  {
    name: 'مرباط',
    nameEn: 'Mirbat',
    total: { male: 9626, female: 6947, both: 16573 },
    omani: { male: 6547, female: 6307, both: 12854 },
    nonOmani: { male: 3079, female: 640, both: 3719 }
  },
  {
    name: 'رخيوت',
    nameEn: 'Rakhyut',
    total: { male: 2790, female: 2234, both: 5024 },
    omani: { male: 2107, female: 2115, both: 4222 },
    nonOmani: { male: 683, female: 119, both: 802 }
  },
  {
    name: 'ثمريت',
    nameEn: 'Thumrayt',
    total: { male: 11590, female: 6083, both: 17673 },
    omani: { male: 4962, female: 4858, both: 9820 },
    nonOmani: { male: 6628, female: 1225, both: 7853 }
  },
  {
    name: 'ضلكوت',
    nameEn: 'Dalkut',
    total: { male: 1696, female: 1505, both: 3201 },
    omani: { male: 1323, female: 1329, both: 2652 },
    nonOmani: { male: 373, female: 176, both: 549 }
  },
  {
    name: 'المزيونة',
    nameEn: 'Al Mazuynah',
    total: { male: 4567, female: 3860, both: 8427 },
    omani: { male: 3739, female: 3503, both: 7242 },
    nonOmani: { male: 828, female: 357, both: 1185 }
  },
  {
    name: 'مقشن',
    nameEn: 'Muqshin',
    total: { male: 349, female: 286, both: 635 },
    omani: { male: 226, female: 242, both: 468 },
    nonOmani: { male: 123, female: 44, both: 167 }
  },
  {
    name: 'شليم وجزر الحلانيات',
    nameEn: 'Shalim & Hallaniyat',
    total: { male: 4157, female: 2359, both: 6516 },
    omani: { male: 2090, female: 1976, both: 4066 },
    nonOmani: { male: 2067, female: 383, both: 2450 }
  },
  {
    name: 'سدح',
    nameEn: 'Sadh',
    total: { male: 3266, female: 2775, both: 6041 },
    omani: { male: 2575, female: 2538, both: 5113 },
    nonOmani: { male: 691, female: 237, both: 928 }
  }
];

export const OMANI_20: AgeGroupData[] = [
  { range: '0-4', male: 15952, female: 15379, total: 31331 },
  { range: '5-9', male: 13917, female: 13402, total: 27319 },
  { range: '10-14', male: 10315, female: 9776, total: 20091 },
  { range: '15-19', male: 8634, female: 8266, total: 16900 },
  { range: '20-24', male: 8710, female: 8338, total: 17048 },
  { range: '25-29', male: 9260, female: 9119, total: 18379 },
  { range: '30-34', male: 9634, female: 9397, total: 19031 },
  { range: '35-39', male: 8714, female: 8552, total: 17266 },
  { range: '40-44', male: 6846, female: 6593, total: 13439 },
  { range: '45-49', male: 4320, female: 3673, total: 7993 },
  { range: '50-54', male: 2783, female: 2812, total: 5595 },
  { range: '55-59', male: 2738, female: 2754, total: 5492 },
  { range: '60-64', male: 2369, female: 2541, total: 4910 },
  { range: '65-69', male: 1303, female: 1567, total: 2870 },
  { range: '70-74', male: 926, female: 1107, total: 2033 },
  { range: '75-79', male: 740, female: 840, total: 1580 },
  { range: '80+', male: 593, female: 1027, total: 1620 }
];

export const NON_OMANI_20: AgeGroupData[] = [
  { range: '0-4', male: 2731, female: 2616, total: 5347 },
  { range: '5-9', male: 3248, female: 3058, total: 6306 },
  { range: '10-14', male: 2779, female: 2715, total: 5494 },
  { range: '15-19', male: 2266, female: 2001, total: 4267 },
  { range: '20-24', male: 8432, female: 2501, total: 10933 },
  { range: '25-29', male: 31408, female: 4656, total: 36064 },
  { range: '30-34', male: 41180, female: 7010, total: 48190 },
  { range: '35-39', male: 33124, female: 5889, total: 39013 },
  { range: '40-44', male: 20757, female: 4651, total: 25408 },
  { range: '45-49', male: 13557, female: 2959, total: 16516 },
  { range: '50-54', male: 9187, female: 1695, total: 10882 },
  { range: '55-59', male: 5246, female: 1012, total: 6258 },
  { range: '60-64', male: 3002, female: 554, total: 3556 },
  { range: '65-69', male: 890, female: 265, total: 1155 },
  { range: '70-74', male: 245, female: 149, total: 394 },
  { range: '75-79', male: 75, female: 64, total: 139 },
  { range: '80+', male: 49, female: 41, total: 90 }
];

export const TOTALS_20: AgeGroupData[] = [
  { range: '0-4', male: 18683, female: 17995, total: 36678 },
  { range: '5-9', male: 17165, female: 16460, total: 33625 },
  { range: '10-14', male: 13094, female: 12491, total: 25585 },
  { range: '15-19', male: 10900, female: 10267, total: 21167 },
  { range: '20-24', male: 17142, female: 10839, total: 27981 },
  { range: '25-29', male: 40668, female: 13775, total: 54443 },
  { range: '30-34', male: 50814, female: 16407, total: 67221 },
  { range: '35-39', male: 41838, female: 14441, total: 56279 },
  { range: '40-44', male: 27603, female: 11244, total: 38847 },
  { range: '45-49', male: 17877, female: 6632, total: 24509 },
  { range: '50-54', male: 11970, female: 4507, total: 16477 },
  { range: '55-59', male: 7984, female: 3766, total: 11750 },
  { range: '60-64', male: 5371, female: 3095, total: 8466 },
  { range: '65-69', male: 2193, female: 1832, total: 4025 },
  { range: '70-74', male: 1171, female: 1256, total: 2427 },
  { range: '75-79', male: 815, female: 904, total: 1719 },
  { range: '80+', male: 642, female: 1068, total: 1710 }
];

export const HEALTH_GROUPS_20: HealthCohort[] = [
  {
    id: 'infants',
    icon: '👶',
    titleAr: 'الرضع أقل من سنة',
    range: 'أقل من 1 سنة',
    count: 7336,
    note: '1.69% من الإجمالي'
  },
  {
    id: 'under5',
    icon: '🧸',
    titleAr: 'الأطفال دون الخامسة',
    range: '0 - 4 سنوات',
    count: 36678,
    note: '8.47% من الإجمالي'
  },
  {
    id: 'students',
    icon: '🎒',
    titleAr: 'طلبة المدارس 5-14 سنة',
    range: '5 - 14 سنة',
    count: 59210,
    note: '13.68% من الإجمالي'
  },
  {
    id: 'reproductive',
    icon: '👩',
    titleAr: 'النساء في سن الإنجاب',
    range: '15 - 49 سنة',
    count: 83605,
    note: '19.31% من الإجمالي'
  },
  {
    id: 'older',
    icon: '🧓',
    titleAr: 'المسنون 60 سنة فأكثر',
    range: '60+ سنة',
    count: 18347,
    note: '4.24% من الإجمالي'
  },
  {
    id: 'other',
    icon: '👥',
    titleAr: 'باقي الفئات الديموغرافية',
    range: 'باقي الأعمار',
    count: 235129,
    note: '54.31% من الإجمالي'
  }
];

