
import { UnitSystem, BMIResult, BMICategory } from '../types';

export const calculateBMI = (height: number, weight: number, system: UnitSystem): BMIResult => {
  let bmi = 0;

  if (system === UnitSystem.METRIC) {
    // Height is in cm, weight is in kg
    const heightInMeters = height / 100;
    bmi = weight / (heightInMeters * heightInMeters);
  } else {
    // Height is in inches, weight is in lbs
    bmi = (703 * weight) / (height * height);
  }

  let category: BMICategory = 'Healthy Weight';
  let message = '';
  let color = 'text-teal-400';

  if (bmi < 18.5) {
    category = 'Underweight';
    message = 'You are below the recommended weight range for your height. We recommend consulting a nutritionist to help you gain weight healthily.';
    color = 'text-blue-400';
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'Healthy Weight';
    message = 'Based on your measurements, your BMI is within the healthy range. Keep up the great work with your nutrition and exercise!';
    color = 'text-teal-400';
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight';
    message = 'You are slightly above the healthy range. A personalized wellness plan could help you achieve a more balanced weight.';
    color = 'text-yellow-500';
  } else if (bmi >= 30 && bmi < 35) {
    category = 'Obese';
    message = 'Your BMI indicates a weight level that may increase risk for certain health conditions. Our coaches can help you start a safe journey.';
    color = 'text-orange-500';
  } else {
    category = 'Severely Obese';
    message = 'Your weight significantly impacts your health profile. We highly recommend a professional consultation for a structured wellness strategy.';
    color = 'text-red-500';
  }

  return { bmi, category, message, color };
};
