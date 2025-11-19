export type JwtTokens = { 
  access: string; 
  refresh: string 
};

export type Patient = { 
  id: number; 
  mrn: string; 
  name: string; 
  sex?: string; 
  created_at: string 
};

export type Visit = {
  id: number; 
  patient: number; 
  doctor: number;
  vitals: Record<string, any>; 
  labs: Record<string, any>;
  notes: string; 
  created_at: string;
};

export type Prediction = {
  visit: number; 
  model_id: string; 
  risk_score: number;
  class_probs: Record<string, number>; 
  created_at: string;
};

export type Explanation = {
  shap_top: Array<{feature:string;
    value:number; 
    impact:number
  }>
};
