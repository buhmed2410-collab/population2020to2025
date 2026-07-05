export type ThemeType = 'minimal' | 'pulse';

export interface AgeGroupData {
  range: string;
  male: number;
  female: number;
  total: number;
}

export interface WilayaData {
  name: string;
  nameEn: string;
  total: { male: number; female: number; both: number };
  omani: { male: number; female: number; both: number };
  nonOmani: { male: number; female: number; both: number };
}

export interface HealthCohort {
  id: string;
  icon: string;
  titleAr: string;
  range: string;
  count: number;
  note: string;
}
