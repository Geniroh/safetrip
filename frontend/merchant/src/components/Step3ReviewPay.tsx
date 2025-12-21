
import React from 'react';
import { Button } from './ui/Button';

interface Step3Props {
  formData: any;
  onBack: () => void;
}

export const Step3ReviewPay: React.FC<Step3Props> = ({ formData, onBack }) => {
  return (
    <div className="animate-in fade-in slide-in-from-right duration-500">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        </div>
        <h2 className="text-2xl font-bold text-deep-obsidian">Confirm Details</h2>
        <p className="text-slate-500">Please review before payment.</p>
      </div>

      <div className="bg-white border-2 border-slate-100 rounded-2xl p-6 shadow-sm mb-8 space-y-4">
        <div className="flex justify-between border-b border-slate-100 pb-4">
            <div>
                <p className="text-xs text-slate-400 uppercase font-bold">Passenger</p>
                <p className="font-bold text-deep-obsidian text-lg">{formData.fullName}</p>
            </div>
            <div className="text-right">
                <p className="text-xs text-slate-400 uppercase font-bold">Blood Group</p>
                <p className="font-bold text-deep-obsidian text-lg">{formData.bloodGroup || 'N/A'}</p>
            </div>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-4">
            <div>
                 <p className="text-xs text-slate-400 uppercase font-bold">Trip Code</p>
                 <p className="font-bold text-deep-obsidian">{formData.tripCode}</p>
            </div>
             <div className="text-right">
                 <p className="text-xs text-slate-400 uppercase font-bold">Emergency</p>
                 <p className="font-bold text-deep-obsidian">{formData.nokName}</p>
            </div>
        </div>
        <div className="bg-blue-50 p-4 rounded-xl flex items-center justify-between">
            <span className="text-sm text-blue-700 font-bold">🛡 Insurance Coverage</span>
            <span className="text-sm text-blue-700 font-bold">₦500,000</span>
        </div>
      </div>

       <div className="flex justify-between items-center mb-8 px-2">
            <span className="text-slate-500 font-medium">Total to Pay (inc. Levy)</span>
            <span className="text-3xl font-extrabold text-deep-obsidian">₦200</span>
       </div>

      <div className="flex gap-4">
        <Button variant="outline" onClick={onBack} className="w-1/3">
          Edit
        </Button>
        <Button className="w-2/3">
          Pay & Secure Trip
        </Button>
      </div>
    </div>
  );
};
