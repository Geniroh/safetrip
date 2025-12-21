import { MultiStepForm } from "@/components/MultiStepForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-clean-slate py-12 px-4 flex flex-col items-center justify-center">
      <div className="text-center mb-8">
        <div className="inline-block px-4 py-1 mb-4 rounded-full bg-caution-yellow text-deep-obsidian font-bold text-xs uppercase tracking-widest">
            Secure Your Journey
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-deep-obsidian mb-4">
            Digital Manifest Registration
        </h1>
        <p className="text-slate-600 max-w-md mx-auto">
            Complete your manifest in 3 simple steps to activate your travel insurance and emergency protection.
        </p>
      </div>

      <MultiStepForm />
      
      <div className="mt-8 text-slate-400 text-xs text-center">
        <p>🔒 Your data is secured by 256-bit SSL encryption.</p>
        <p>NDPA Compliant • FRSC Approved</p>
      </div>
    </div>
  );
}
