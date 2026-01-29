
export enum UnitSystem {
  METRIC = 'METRIC',
  IMPERIAL = 'IMPERIAL'
}

export type BMICategory = 'Underweight' | 'Healthy Weight' | 'Overweight' | 'Obese' | 'Severely Obese';

export interface BMIResult {
  bmi: number;
  category: BMICategory;
  message: string;
  color: string;
}
