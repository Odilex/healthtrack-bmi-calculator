
import React, { useState, useEffect } from 'react';
import { UnitSystem, BMIResult } from '../types';
import { calculateBMI } from '../utils/bmi';

const BMICalculator: React.FC = () => {
  const [unitSystem, setUnitSystem] = useState<UnitSystem>(UnitSystem.METRIC);
  const [height, setHeight] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [result, setResult] = useState<BMIResult | null>(null);

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!height || !weight) return;

    const res = calculateBMI(parseFloat(height), parseFloat(weight), unitSystem);
    setResult(res);
  };

  const handleReset = () => {
    setHeight('');
    setWeight('');
    setResult(null);
  };

  // Reset result when toggling units as input meanings change
  useEffect(() => {
    setResult(null);
    setHeight('');
    setWeight('');
  }, [unitSystem]);

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 max-w-xl">
      <div className="space-y-6">
        
        {/* Unit Selector */}
        <div>
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3">
            Select Measurement System
          </label>
          <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
            <button
              onClick={() => setUnitSystem(UnitSystem.METRIC)}
              className={`flex-1 py-3 text-sm font-semibold rounded-xl transition-all ${
                unitSystem === UnitSystem.METRIC
                  ? 'bg-white text-teal-500 shadow-sm ring-1 ring-slate-100'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Metric (cm/kg)
            </button>
            <button
              onClick={() => setUnitSystem(UnitSystem.IMPERIAL)}
              className={`flex-1 py-3 text-sm font-semibold rounded-xl transition-all ${
                unitSystem === UnitSystem.IMPERIAL
                  ? 'bg-white text-teal-500 shadow-sm ring-1 ring-slate-100'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Imperial (ft/in/lbs)
            </button>
          </div>
        </div>

        {/* Inputs */}
        <form onSubmit={handleCalculate} className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block">
              Height ({unitSystem === UnitSystem.METRIC ? 'cm' : 'inches'})
            </label>
            <div className="relative group">
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder={unitSystem === UnitSystem.METRIC ? "e.g. 180" : "e.g. 70"}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-5 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-400/20 focus:border-teal-400 transition-all"
              />
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 text-sm font-medium group-focus-within:text-teal-400 transition-colors">
                {unitSystem === UnitSystem.METRIC ? 'cm' : 'in'}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block">
              Weight ({unitSystem === UnitSystem.METRIC ? 'kg' : 'lbs'})
            </label>
            <div className="relative group">
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={unitSystem === UnitSystem.METRIC ? "e.g. 75" : "e.g. 165"}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-5 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-400/20 focus:border-teal-400 transition-all"
              />
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 text-sm font-medium group-focus-within:text-teal-400 transition-colors">
                {unitSystem === UnitSystem.METRIC ? 'kg' : 'lbs'}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={!height || !weight}
            className="col-span-2 mt-2 bg-teal-400 hover:bg-teal-500 disabled:opacity-50 disabled:cursor-not-allowed text-slate-900 font-bold py-4 rounded-2xl shadow-lg shadow-teal-400/20 transition-all active:scale-[0.98]"
          >
            Calculate My BMI
          </button>
          
          <button
            type="button"
            onClick={handleReset}
            className="col-span-2 text-slate-400 hover:text-slate-600 text-xs font-semibold uppercase tracking-widest text-center mt-2 transition-colors"
          >
            Reset/Clear Form
          </button>
        </form>

        {/* Result Area */}
        {result && (
          <div className="mt-8 p-6 rounded-2xl border-2 border-teal-50 bg-teal-50/30 animate-in zoom-in-95 duration-300 relative overflow-hidden">
            <div className="absolute top-4 right-4 text-teal-200">
               <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                 <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
               </svg>
            </div>
            <label className="text-[10px] font-bold text-teal-500 uppercase tracking-widest block mb-2">
              Your Result
            </label>
            <div className="flex items-baseline gap-4 mb-3">
              <span className="text-4xl font-extrabold text-slate-900">{result.bmi.toFixed(1)}</span>
              <span className="text-lg font-bold text-teal-400 italic">{result.category}</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              {result.message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BMICalculator;
