export type AuditStatus = 'pending' | 'pass' | 'warning' | 'fail';
export type Priority = 'low' | 'medium' | 'high';

export interface AuditItem {
  id: string;
  title: string;
  description?: string;
  status: AuditStatus;
  notes?: string;
  recommendation?: string;
  priority?: Priority;
  tags?: string[];
}

export interface AuditSection {
  id: string;
  number: number;
  title: string;
  description: string;
  icon: string;
  items: AuditItem[];
}

export interface AuditState {
  sections: AuditSection[];
  clientName: string;
  auditDate: string;
  lastSaved?: string;
}

export interface SectionProgress {
  total: number;
  completed: number;
  passed: number;
  warning: number;
  failed: number;
  percentage: number;
}

export interface OverallProgress {
  totalItems: number;
  checkedItems: number;
  passedItems: number;
  warningItems: number;
  failedItems: number;
  overallPercentage: number;
  sectionsProgress: Record<string, SectionProgress>;
}
