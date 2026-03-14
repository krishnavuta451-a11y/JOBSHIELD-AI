
import React, { useState } from 'react';
import Header from './components/Header';
import JobInputForm from './components/JobInputForm';
import RiskDashboard from './components/RiskDashboard';
import InfoModal, { ModalType } from './components/InfoModal';
import { JobData, RiskAnalysis, AnalysisStatus } from './types';
import { analyzeJobPosting } from './services/geminiService';
import { 
  ShieldAlert, 
  RefreshCcw, 
  AlertCircle, 
  ExternalLink, 
  Zap, 
  ShieldCheck,
  Search,
  Target,
  Layers,
  Lock,
  Cpu
} from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [analysis, setAnalysis] = useState<RiskAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const handleAudit = async (data: JobData) => {
    setStatus(AnalysisStatus.LOADING);
    setError(null);
    try {
      const result = await analyzeJobPosting(data);
      setAnalysis(result);
      setStatus(AnalysisStatus.SUCCESS);
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Ensemble engine timed out. Verify network connection.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const reset = () => {
    setStatus(AnalysisStatus.IDLE);
    setAnalysis(null);
    setError(null);
  };

  const openModal = (type: ModalType) => setActiveModal(type);
  const closeModal = () => setActiveModal(null);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-100 antialiased">
      <Header onOpenModal={openModal} />
      
      {/* Informational Modal */}
      <InfoModal type={activeModal} onClose={closeModal} />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-16 md:py-24 space-y-24">
        {/* Hero Section */}
        <section className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white shadow-sm border border-slate-100 text-blue-700 text-[11px] font-black uppercase tracking-[0.25em]">
            <Cpu className="h-4 w-4 animate-pulse" />
            Explainable AI Protection v2.1
          </div>
          <h1 className="text-6xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.85] md:leading-[1]">
            Intelligent <span className="text-blue-600 italic">Fraud</span> Detection for Your Career
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Verify jobs and internships with our 
            <span className="text-slate-900 font-bold underline decoration-blue-500 underline-offset-4 ml-1">Multi-Model Ensemble</span>. 
            Don't just detect scams—understand them.
          </p>
        </section>

        {/* Core Interaction */}
        <div className="space-y-20">
          {status !== AnalysisStatus.SUCCESS && (
            <div className="relative">
              <div className="absolute -inset-10 bg-gradient-to-tr from-blue-500/10 via-indigo-500/5 to-purple-500/10 blur-[100px] opacity-60 -z-10" />
              <section className="max-w-5xl mx-auto">
                <JobInputForm onSubmit={handleAudit} isLoading={status === AnalysisStatus.LOADING} />
              </section>
            </div>
          )}

          {status === AnalysisStatus.ERROR && (
            <div className="p-6 bg-red-50 border-2 border-red-100 rounded-3xl flex items-center gap-5 text-red-700 max-w-3xl mx-auto animate-in zoom-in-95">
              <AlertCircle className="h-8 w-8 shrink-0" />
              <p className="text-sm font-black uppercase tracking-tight">{error}</p>
              <button onClick={reset} className="ml-auto text-xs font-black uppercase tracking-widest bg-red-600 text-white px-5 py-2.5 rounded-xl hover:bg-red-700 transition-all shadow-lg active:scale-95">Reset System</button>
            </div>
          )}

          {status === AnalysisStatus.SUCCESS && analysis && (
            <div id="results-section" className="space-y-12">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-8 border-b border-slate-200 pb-12">
                <div className="space-y-2 text-center sm:text-left">
                  <h2 className="text-4xl font-black tracking-tight text-slate-900">Analysis Dashboard</h2>
                  <p className="text-slate-500 font-bold text-sm flex items-center justify-center sm:justify-start gap-2 uppercase tracking-widest">
                    <Lock className="h-4 w-4 text-emerald-500" />
                    Secure Sandbox Report
                  </p>
                </div>
                <button 
                  onClick={reset}
                  className="group flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-2xl hover:shadow-blue-200 active:scale-95"
                >
                  <RefreshCcw className="h-5 w-5 group-hover:rotate-180 transition-transform duration-700" />
                  New Session
                </button>
              </div>
              <RiskDashboard analysis={analysis} />
            </div>
          )}
        </div>

        {/* Technical Capabilities Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-20 border-t border-slate-200">
          <div 
            onClick={() => openModal('HOW_IT_WORKS')}
            className="group space-y-6 cursor-pointer"
          >
            <div className="h-14 w-14 rounded-[1.25rem] bg-orange-100 flex items-center justify-center text-orange-600 group-hover:rotate-6 transition-all duration-500 shadow-sm">
              <Layers className="h-7 w-7" />
            </div>
            <h4 className="text-xl font-black text-slate-900 tracking-tight">Transformer Core</h4>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Fine-tuned BERT/RoBERTa models analyze description semantics to identify manipulative urgency and professional-tone deviations.
            </p>
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-blue-600 group-hover:translate-x-1 transition-transform">Learn Physics <ExternalLink className="h-3 w-3" /></span>
          </div>
          <div 
            onClick={() => openModal('HOW_IT_WORKS')}
            className="group space-y-6 cursor-pointer"
          >
            <div className="h-14 w-14 rounded-[1.25rem] bg-blue-100 flex items-center justify-center text-blue-600 group-hover:rotate-6 transition-all duration-500 shadow-sm">
              <Cpu className="h-7 w-7" />
            </div>
            <h4 className="text-xl font-black text-slate-900 tracking-tight">XGBoost Ensemble</h4>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Ensemble voting architecture evaluates structured features like domain age, compensation legitimacy, and company verified status.
            </p>
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-blue-600 group-hover:translate-x-1 transition-transform">Architecture <ExternalLink className="h-3 w-3" /></span>
          </div>
          <div 
            onClick={() => openModal('ABOUT')}
            className="group space-y-6 cursor-pointer"
          >
            <div className="h-14 w-14 rounded-[1.25rem] bg-purple-100 flex items-center justify-center text-purple-600 group-hover:rotate-6 transition-all duration-500 shadow-sm">
              <Target className="h-7 w-7" />
            </div>
            <h4 className="text-xl font-black text-slate-900 tracking-tight">Explainable AI</h4>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Real-time SHAP analysis provides transparent feature attribution, showing exactly why a posting was flagged as suspicious.
            </p>
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-blue-600 group-hover:translate-x-1 transition-transform">Explore SHAP <ExternalLink className="h-3 w-3" /></span>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-slate-500 py-24 mt-32">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-12">
          <div className="flex items-center justify-center gap-3 text-white">
            <ShieldCheck className="h-8 w-8 text-blue-500" />
            <span className="text-2xl font-black tracking-tighter italic uppercase">JOBSHIELD AI</span>
          </div>
          <p className="text-base max-w-2xl mx-auto leading-relaxed font-medium opacity-80">
            Leading the search for safe careers. Our ensemble architecture provides a multi-layered defense for students and professionals against the evolving landscape of digital job fraud.
          </p>
          <div className="flex flex-wrap justify-center gap-10 text-[12px] font-black uppercase tracking-[0.3em]">
            <button onClick={() => openModal('DOCUMENTATION')} className="hover:text-blue-400 transition-colors uppercase">Documentation</button>
            <button onClick={() => openModal('SAFETY_TIPS')} className="hover:text-blue-400 transition-colors uppercase">Safety Protocol</button>
            <button onClick={() => openModal('HOW_IT_WORKS')} className="hover:text-blue-400 transition-colors uppercase">ML Engine</button>
            <button onClick={() => openModal('LEGAL')} className="hover:text-blue-400 transition-colors uppercase">Privacy</button>
          </div>
          <div className="pt-12 border-t border-slate-900 text-[10px] font-bold tracking-[0.1em] opacity-40">
            &copy; {new Date().getFullYear()} JOBSHIELD AI PLATFORM. DEVELOPED FOR CAREER SECURITY.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
