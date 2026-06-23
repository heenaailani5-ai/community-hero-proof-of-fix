export interface AuditIssue {
  id: string;
  category: string;
  subcategory: string;
  dimensions_estimated: string;
  neglect_days: number;
  estimated_repair_cost_inr: number;
  risk_assessment: 'High Risk' | 'Medium Risk' | 'Low Risk' | string;
  risk_justification: string;
  estimated_city?: string; // added by user edits
  
  // Appended by app
  lat: number;
  lng: number;
  timestamp: Date;
  imagePreviewUrl: string;
}

export interface MetricTotals {
  totalIssues: number;
  totalCost: number;
  highRiskCount: number;
}
