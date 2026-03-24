import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import {
  Upload,
  FileText,
  Image as ImageIcon,
  CheckSquare,
  ToggleLeft,
  AlignLeft,
  BookOpen,
  X,
  CheckCircle,
  ArrowRight,
  Cpu,
  ScanLine,
  Brain,
} from 'lucide-react';

type ExamType = 'multiple-choice' | 'true-false' | 'short-answer' | 'essay';
type Step = 'upload' | 'configure' | 'processing' | 'done';

const examTypes = [
  { id: 'multiple-choice' as ExamType, label: 'Multiple Choice', icon: CheckSquare, desc: 'Automated answer matching' },
  { id: 'true-false' as ExamType, label: 'True / False', icon: ToggleLeft, desc: 'Boolean evaluation' },
  { id: 'short-answer' as ExamType, label: 'Short Answer', icon: AlignLeft, desc: 'NLP-powered analysis' },
  { id: 'essay' as ExamType, label: 'Essay', icon: BookOpen, desc: 'Deep AI comprehension' },
];

const processingSteps = [
  { icon: ScanLine, label: 'OCR Scanning', desc: 'Extracting text from scanned papers...', duration: 1200 },
  { icon: Brain, label: 'NLP Analysis', desc: 'Analyzing answers with language model...', duration: 1800 },
  { icon: Cpu, label: 'AI Grading', desc: 'Scoring responses and computing metrics...', duration: 1500 },
  { icon: CheckCircle, label: 'Report Generation', desc: 'Creating detailed performance reports...', duration: 1000 },
];

export function UploadExam() {
  const navigate = useNavigate();
  const examFileRef = useRef<HTMLInputElement>(null);
  const keyFileRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<Step>('upload');
  const [examFile, setExamFile] = useState<File | null>(null);
  const [keyFile, setKeyFile] = useState<File | null>(null);
  const [examType, setExamType] = useState<ExamType>('multiple-choice');
  const [examName, setExamName] = useState('');
  const [processingStep, setProcessingStep] = useState(0);
  const [processingProgress, setProcessingProgress] = useState(0);

  const handleExamDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) setExamFile(file);
  };

  const handleStartGrading = () => {
    setStep('processing');
    let step = 0;
    let progress = 0;
    const totalDuration = processingSteps.reduce((a, s) => a + s.duration, 0);
    let elapsed = 0;

    const runStep = (idx: number) => {
      if (idx >= processingSteps.length) {
        setProcessingProgress(100);
        setTimeout(() => setStep('done'), 500);
        return;
      }
      setProcessingStep(idx);
      const dur = processingSteps[idx].duration;
      const interval = setInterval(() => {
        elapsed += 100;
        const pct = Math.min(100, Math.round((elapsed / totalDuration) * 100));
        setProcessingProgress(pct);
      }, 100);
      setTimeout(() => {
        clearInterval(interval);
        runStep(idx + 1);
      }, dur);
    };

    runStep(0);
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-slate-800">Upload New Exam</h1>
        <p className="text-slate-500 text-sm mt-0.5">AI-powered grading engine will process your exam automatically.</p>
      </div>

      {/* Steps indicator */}
      <div className="flex items-center gap-2 mb-8">
        {(['upload', 'configure', 'processing', 'done'] as Step[]).map((s, i, arr) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step === s
                  ? 'bg-blue-600 text-white scale-110 shadow-lg shadow-blue-200'
                  : (arr.indexOf(step) > i)
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-200 text-slate-500'
              }`}
            >
              {arr.indexOf(step) > i ? <CheckCircle className="w-4 h-4" /> : i + 1}
            </div>
            <span className={`text-xs font-medium capitalize hidden sm:block ${step === s ? 'text-blue-600' : 'text-slate-400'}`}>
              {s}
            </span>
            {i < arr.length - 1 && (
              <div className={`w-8 h-0.5 mx-1 rounded-full ${arr.indexOf(step) > i ? 'bg-emerald-400' : 'bg-slate-200'}`} />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Upload */}
        {step === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* Exam upload */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-slate-800 mb-1">Exam Papers</h3>
              <p className="text-slate-500 text-sm mb-4">Upload scanned exam sheets (PDF or images)</p>
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
                  examFile ? 'border-blue-300 bg-blue-50' : 'border-slate-200 hover:border-blue-300 hover:bg-blue-50/50'
                }`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleExamDrop}
                onClick={() => examFileRef.current?.click()}
              >
                <input
                  ref={examFileRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={(e) => e.target.files?.[0] && setExamFile(e.target.files[0])}
                />
                {examFile ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                      <FileText className="w-7 h-7 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{examFile.name}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{(examFile.size / 1024).toFixed(1)} KB</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); setExamFile(null); }}
                      className="text-red-400 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center">
                      <Upload className="w-7 h-7 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-slate-600 text-sm font-medium">Drop files here or click to browse</p>
                      <p className="text-slate-400 text-xs mt-0.5">Supports PDF, PNG, JPG</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="flex items-center gap-1 text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                        <FileText className="w-3 h-3" /> PDF
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                        <ImageIcon className="w-3 h-3" /> Images
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Answer key upload */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-slate-800 mb-1">Answer Key</h3>
              <p className="text-slate-500 text-sm mb-4">Upload the answer key for automated grading</p>
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
                  keyFile ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50'
                }`}
                onClick={() => keyFileRef.current?.click()}
              >
                <input
                  ref={keyFileRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.png,.jpg,.jpeg,.docx"
                  onChange={(e) => e.target.files?.[0] && setKeyFile(e.target.files[0])}
                />
                {keyFile ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center">
                      <CheckCircle className="w-7 h-7 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{keyFile.name}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{(keyFile.size / 1024).toFixed(1)} KB</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); setKeyFile(null); }}
                      className="text-red-400 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center">
                      <CheckSquare className="w-7 h-7 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-slate-600 text-sm font-medium">Upload answer key</p>
                      <p className="text-slate-400 text-xs mt-0.5">PDF, Word, or Image</p>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => setStep('configure')}
                disabled={!examFile}
                className="w-full mt-4 py-3 bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-xl font-semibold shadow-sm hover:shadow-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Configure */}
        {step === 'configure' && (
          <motion.div
            key="configure"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-2xl space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-slate-800 mb-1">Exam Configuration</h3>
              <p className="text-slate-500 text-sm mb-5">Set up grading parameters</p>

              <div className="mb-5">
                <label className="text-slate-700 text-sm mb-2 block">Exam Name</label>
                <input
                  type="text"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  placeholder="e.g. Mathematics – Chapter 5 Quiz"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="text-slate-700 text-sm mb-3 block">Exam Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {examTypes.map(({ id, label, icon: Icon, desc }) => (
                    <button
                      key={id}
                      onClick={() => setExamType(id)}
                      className={`flex flex-col gap-2 p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                        examType === id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200 hover:border-blue-200 hover:bg-blue-50/30'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${examType === id ? 'bg-blue-500' : 'bg-slate-100'}`}>
                        <Icon className={`w-4 h-4 ${examType === id ? 'text-white' : 'text-slate-500'}`} />
                      </div>
                      <div>
                        <p className={`text-sm font-semibold ${examType === id ? 'text-blue-700' : 'text-slate-700'}`}>{label}</p>
                        <p className="text-xs text-slate-500">{desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep('upload')}
                  className="flex-1 py-3 border border-slate-200 text-slate-600 rounded-xl font-medium hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={handleStartGrading}
                  className="flex-1 py-3 bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-xl font-semibold shadow-sm hover:shadow-blue-200 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Cpu className="w-4 h-4" />
                  Start AI Grading
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Processing */}
        {step === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto"
          >
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500"
                />
                <Brain className="w-9 h-9 text-blue-600" />
              </div>

              <h2 className="text-slate-800 mb-1">AI is grading your exam...</h2>
              <p className="text-slate-500 text-sm mb-6">Please wait while our engine processes the papers.</p>

              {/* Progress bar */}
              <div className="mb-6">
                <div className="flex justify-between text-xs text-slate-500 mb-2">
                  <span>Processing</span>
                  <span>{processingProgress}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"
                    style={{ width: `${processingProgress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-3 text-left">
                {processingSteps.map(({ icon: Icon, label, desc }, i) => (
                  <div
                    key={label}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                      i === processingStep
                        ? 'bg-blue-50 border border-blue-100'
                        : i < processingStep
                        ? 'opacity-50'
                        : 'opacity-30'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      i < processingStep ? 'bg-emerald-500' : i === processingStep ? 'bg-blue-500' : 'bg-slate-200'
                    }`}>
                      {i < processingStep ? (
                        <CheckCircle className="w-4 h-4 text-white" />
                      ) : (
                        <Icon className={`w-4 h-4 ${i === processingStep ? 'text-white' : 'text-slate-400'}`} />
                      )}
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${i === processingStep ? 'text-blue-700' : 'text-slate-600'}`}>{label}</p>
                      {i === processingStep && <p className="text-xs text-blue-500">{desc}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 4: Done */}
        {step === 'done' && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto"
          >
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-10 h-10 text-emerald-500" />
              </motion.div>
              <h2 className="text-slate-800 mb-1">Grading Complete!</h2>
              <p className="text-slate-500 text-sm mb-6">
                Your exam has been graded successfully. AI-powered reports are ready.
              </p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { label: 'Papers Graded', value: '28' },
                  { label: 'Avg Score', value: '76%' },
                  { label: 'Pass Rate', value: '86%' },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-slate-50 rounded-xl p-3">
                    <p className="text-xl font-bold text-slate-800">{value}</p>
                    <p className="text-xs text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => { setStep('upload'); setExamFile(null); setKeyFile(null); }}
                  className="flex-1 py-3 border border-slate-200 text-slate-600 rounded-xl font-medium hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Upload Another
                </button>
                <button
                  onClick={() => navigate('/teacher/results')}
                  className="flex-1 py-3 bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-xl font-semibold cursor-pointer"
                >
                  View Results →
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
