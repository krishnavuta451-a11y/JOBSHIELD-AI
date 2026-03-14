
export interface FeatureInfluence {
  feature: string;
  impact: number; // -10 to +10 (negative reduces risk, positive increases it)
  description: string;
}

export interface RiskAnalysis {
  riskScore: number; 
  riskLevel: 'Safe' | 'Suspicious' | 'High Risk' | 'Critical';
  summary: string;
  ensembleMetrics: {
    transformerScore: number; // BERT/RoBERTa (0-10)
    ensembleScore: number; // XGBoost (0-10)
    anomalyScore: number; // Isolation Forest (0-10)
  };
  domainTrust: {
    score: number;
    findings: string;
    isVerified: boolean;
    domainAge?: string;
  };
  salaryAnalysis: {
    isAnomaly: boolean;
    benchmarkComparison: string;
    percentDeviation: number;
  };
  featureInfluence: FeatureInfluence[]; // SHAP values
  trustFactors: string[];
  redFlags: string[];
  recommendations: string[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface JobData {
  title: string;
  company: string;
  description: string;
  salary?: string;
  contactEmail?: string;
  website?: string;
}
