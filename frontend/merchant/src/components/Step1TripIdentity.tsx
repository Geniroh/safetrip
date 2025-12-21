
import React from 'react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

interface Step1Props {
  formData: any;
  updateData: (data: any) => void;
  onNext: () => void;
}

export const Step1TripIdentity: React.FC<Step1Props> = ({ formData, updateData, onNext }) => {
  
  const validate = () => {
    // Simple verification (in a real app this would be more robust)
    return formData.tripCode && formData.fullName && formData.phoneNumber;
  };

  const handleNext = () => {
    if (validate()) onNext();
  };

  return (
    <div className="animate-in fade-in slide-in-from-right duration-500">
      <h2 className="text-2xl font-bold mb-6 text-deep-obsidian">Trip & Identity</h2>
      
      <Input 
        label="Trip Code / Plate Number" 
        placeholder="e.g. ABC-123-XY" 
        value={formData.tripCode}
        onChange={(e) => updateData({ tripCode: e.target.value })}
      />
      
      <Input 
        label="Full Name" 
        placeholder="Enter your full name" 
        value={formData.fullName}
        onChange={(e) => updateData({ fullName: e.target.value })}
      />
      
      <Input 
        label="Phone Number" 
        placeholder="803 000 0000" 
        prefix="+234"
        type="tel"
        value={formData.phoneNumber}
        onChange={(e) => updateData({ phoneNumber: e.target.value })}
      />

      <div className="mt-8">
        <Button onClick={handleNext} fullWidth disabled={!validate()}>
          Continue to Safety Info
        </Button>
      </div>
    </div>
  );
};
