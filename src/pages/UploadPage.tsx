import { useState } from 'react';

interface UploadPageProps {
  onNavigate: (page: string) => void;
}

type UploadStep = 'idle' | 'uploading' | 'sanitizing' | 'transcribing' | 'evaluating' | 'done';

const steps = [
  { key: 'sanitizing', label: 'Sanitizing video', desc: 'Removing PII and verifying file integrity' },
  { key: 'transcribing', label: 'Transcribing audio', desc: 'Converting speech to structured transcript' },
  { key: 'evaluating', label: 'Evaluating performance', desc: 'AI scoring clarity, engagement, and structure' },
];

export default function UploadPage({ onNavigate }: UploadPageProps) {
  const [step, setStep] = useState<UploadStep>('idle');
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  function startFakeUpload(name: string) {
    setFileName(name);
    setStep('uploading');
    setProgress(0);

    // Simulate progress
    let p = 0;
    const interval = setInterval(() => {
      p += 8;
      setProgress(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(interval);
        runProcessingSteps();
      }
    }, 120);
  }

  async function runProcessingSteps() {
    for (const s of ['sanitizing', 'transcribing', 'evaluating'] as UploadStep[]) {
      setStep(s);
      await delay(1800);
    }
    setStep('done');
    await delay(1000);
    onNavigate('session_detail');
  }

  function delay(ms: number) {
    return new Promise((res) => setTimeout(res, ms));
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) startFakeUpload(file.name);
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) startFakeUpload(file.name);
  }

  const currentStepIdx = steps.findIndex((s) => s.key === step);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1F1F1F]">Upload Session Recording</h2>
        <p className="text-sm text-gray-500 mt-1">Upload a classroom video and our AI will analyze it automatically.</p>
      </div>

      {/* Upload area */}
      {step === 'idle' && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${
            dragging
              ? 'border-[#4DA6FF] bg-blue-50'
              : 'border-gray-200 bg-white hover:border-[#4DA6FF] hover:bg-blue-50/30'
          }`}
        >
          <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-[#4DA6FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <p className="text-base font-semibold text-[#1F1F1F] mb-1">Drag & drop your video here</p>
          <p className="text-sm text-gray-400 mb-5">MP4, MOV, or AVI · Max 2 GB</p>
          <label className="cursor-pointer">
            <span className="bg-[#4DA6FF] text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-blue-500 transition-colors inline-block">
              Browse File
            </span>
            <input type="file" accept="video/*" className="hidden" onChange={handleFileInput} />
          </label>
        </div>
      )}

      {/* Upload progress */}
      {step === 'uploading' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
              <svg className="w-5 h-5 text-[#4DA6FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1F1F1F]">{fileName}</p>
              <p className="text-xs text-gray-400">Uploading…</p>
            </div>
            <span className="ml-auto text-sm font-bold text-[#4DA6FF]">{progress}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2.5">
            <div
              className="h-2.5 rounded-full bg-gradient-to-r from-[#4DA6FF] to-[#2EC4B6] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Processing steps */}
      {(step === 'sanitizing' || step === 'transcribing' || step === 'evaluating') && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <p className="text-sm font-semibold text-[#1F1F1F] mb-2">Processing <span className="text-[#4DA6FF]">{fileName}</span></p>
          {steps.map((s, idx) => {
            const isDone = idx < currentStepIdx;
            const isActive = idx === currentStepIdx;
            const isPending = idx > currentStepIdx;
            return (
              <div key={s.key} className={`flex items-start gap-3 p-3 rounded-xl transition-all ${isActive ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                  isDone ? 'bg-[#2EC4B6] text-white' :
                  isActive ? 'bg-[#4DA6FF] text-white' :
                  'bg-gray-200 text-gray-400'
                }`}>
                  {isDone ? '✓' : isActive ? (
                    <span className="animate-spin inline-block">◌</span>
                  ) : String(idx + 1)}
                </div>
                <div>
                  <p className={`text-sm font-medium ${isPending ? 'text-gray-400' : 'text-[#1F1F1F]'}`}>{s.label}</p>
                  <p className={`text-xs ${isPending ? 'text-gray-300' : 'text-gray-500'}`}>{s.desc}</p>
                </div>
                {isActive && (
                  <span className="ml-auto text-xs text-[#4DA6FF] font-medium animate-pulse">In progress…</span>
                )}
                {isDone && (
                  <span className="ml-auto text-xs text-[#2EC4B6] font-medium">Complete</span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Done */}
      {step === 'done' && (
        <div className="bg-teal-50 border border-teal-100 rounded-2xl p-6 text-center">
          <div className="w-12 h-12 rounded-full bg-[#2EC4B6] flex items-center justify-center mx-auto mb-3">
            <span className="text-white text-xl font-bold">✓</span>
          </div>
          <p className="text-base font-semibold text-[#1F1F1F]">Analysis Complete!</p>
          <p className="text-sm text-gray-500 mt-1">Redirecting to session detail…</p>
        </div>
      )}

      {/* Instructions */}
      {step === 'idle' && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">What happens next</p>
          <div className="space-y-3">
            {[
              { icon: '🛡', title: 'Video Sanitization', desc: 'Student faces and identifiable info are automatically blurred.' },
              { icon: '📝', title: 'AI Transcription', desc: 'Your audio is transcribed and timestamped for evidence linking.' },
              { icon: '🤖', title: 'Performance Evaluation', desc: 'AI scores Clarity, Engagement, and Structure with a confidence rating.' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="text-lg">{item.icon}</span>
                <div>
                  <p className="text-sm font-medium text-[#1F1F1F]">{item.title}</p>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
