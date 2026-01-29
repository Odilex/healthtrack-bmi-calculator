
import React, { useState } from 'react';
import Header from './components/Header';
import BMICalculator from './components/BMICalculator';
import PromoCard from './components/PromoCard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Calculator Section */}
          <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                HealthTrack <span className="text-teal-400">BMI Calculator</span>
              </h1>
              <p className="text-slate-500 text-lg max-w-lg">
                Calculate your Body Mass Index (BMI) to understand your health status and receive personalized wellness recommendations.
              </p>
            </div>

            <BMICalculator />
          </div>

          {/* Right Column: Promotional/Visual Section */}
          <div className="animate-in fade-in slide-in-from-right-4 duration-700 delay-100">
            <PromoCard />
          </div>
          
        </div>

        {/* Footer / Info Section */}
        <section className="mt-20 border-t border-slate-200 pt-12 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900">What is BMI?</h3>
              <p className="text-sm text-slate-600">
                Body Mass Index (BMI) is a person's weight in kilograms divided by the square of height in meters. It is an inexpensive and easy screening method for weight category—underweight, healthy weight, overweight, and obesity.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900">Accuracy</h3>
              <p className="text-sm text-slate-600">
                While BMI is a useful indicator, it does not measure body fat directly and doesn't account for muscle mass, bone density, and overall body composition.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900">Next Steps</h3>
              <p className="text-sm text-slate-600">
                Regardless of your BMI, a balanced diet and regular physical activity are essential for health. Consult our expert coaches for a personalized health plan.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
