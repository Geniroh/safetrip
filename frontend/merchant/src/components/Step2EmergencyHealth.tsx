
import React from 'react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

interface Step2Props {
  formData: any;
  updateData: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const BLOOD_GROUPS = ['A', 'B', 'AB', 'O'];

export const Step2EmergencyHealth: React.FC<Step2Props> = ({ formData, updateData, onNext, onBack }) => {
  
  const validate = () => {
    return formData.nokName && formData.nokPhone && formData.nokPhone !== formData.phoneNumber;
  };

  return (
    <div className="animate-in fade-in slide-in-from-right duration-500">
      <h2 className="text-2xl font-bold mb-6 text-deep-obsidian">Emergency & Health</h2>
      
      <Input 
        label="Next of Kin Name" 
        placeholder="Who should we call?" 
        value={formData.nokName}
        onChange={(e) => updateData({ nokName: e.target.value })}
      />
      
      <Input 
        label="Next of Kin Phone" 
        placeholder="803 000 0000" 
        prefix="+234"
        type="tel"
        value={formData.nokPhone}
        error={formData.nokPhone && formData.nokPhone === formData.phoneNumber ? "Cannot be same as your number" : ""}
        onChange={(e) => updateData({ nokPhone: e.target.value })}
      />

      <div className="mb-8">
        <label className="block text-sm font-bold text-deep-obsidian mb-3 font-heading">
            Blood Group (Optional)
        </label>
        <div className="flex gap-3 flex-wrap">
            {BLOOD_GROUPS.map(group => (
                <button 
                    key={group}
                    className={`
                        w-14 h-14 rounded-full font-bold text-lg border-2 transition
                        ${formData.bloodGroup === group 
                            ? 'bg-deep-obsidian text-white border-deep-obsidian' 
                            : 'bg-white text-slate-500 border-slate-200 hover:border-deep-obsidian'
                        }
                    `}
                    onClick={() => updateData({ bloodGroup: group })}
                >
                    {group}
                </button>
            ))}
        </div>
      </div>

       <button className="text-safety-blue font-bold text-sm flex items-center mb-8 hover:underline">
            + Add Child / Dependent
       </button>

      <div className="flex gap-4">
        <Button variant="outline" onClick={onBack} className="w-1/3">
          Back
        </Button>
        <Button onClick={onNext} className="w-2/3" disabled={!validate()}>
          Review Trip
        </Button>
      </div>
    </div>
  );
};
