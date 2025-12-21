
"use client";

import React, { useState } from 'react';
import { ProgressBar } from './ProgressBar';
import { Step1TripIdentity } from './Step1TripIdentity';
import { Step2EmergencyHealth } from './Step2EmergencyHealth';
import { Step3ReviewPay } from './Step3ReviewPay';

interface FormData {
  tripCode: string;
  fullName: string;
  phoneNumber: string;
  nokName: string;
  nokPhone: string;
  bloodGroup: string;
}

const INITIAL_DATA: FormData = {
  tripCode: "",
  fullName: "",
  phoneNumber: "",
  nokName: "",
  nokPhone: "",
  bloodGroup: ""
};

export const MultiStepForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_DATA);

  const updateData = (fields: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...fields }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-12 border border-slate-100">
      <ProgressBar currentStep={step} totalSteps={3} />
      
      <div className="min-h-[400px]">
        {step === 1 && (
            <Step1TripIdentity 
                formData={formData} 
                updateData={updateData} 
                onNext={nextStep} 
            />
        )}
        {step === 2 && (
            <Step2EmergencyHealth 
                formData={formData} 
                updateData={updateData} 
                onNext={nextStep} 
                onBack={prevStep} 
            />
        )}
        {step === 3 && (
            <Step3ReviewPay 
                formData={formData} 
                onBack={prevStep} 
            />
        )}
      </div>
    </div>
  );
};
