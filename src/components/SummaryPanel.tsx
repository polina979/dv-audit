import { useMemo, useState } from 'react';
import { 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  Lightbulb,
  X,
  Copy,
  ChevronDown,
  ChevronUp,
  Flag
} from 'lucide-react';
import type { AuditSection, Priority } from '@/types/audit';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface SummaryPanelProps {
  sections: AuditSection[];
  clientName: string;
  isOpen: boolean;
  onClose: () => void;
}

const priorityOrder: Priority[] = ['high', 'medium', 'low'];

const priorityConfig: Record<Priority, { label: string; color: string; bgColor: string; iconColor: string }> = {
  high: { 
    label: 'Высокий', 
    color: 'text-red-700', 
    bgColor: 'bg-red-50',
    iconColor: 'text-red-500'
  },
  medium: { 
    label: 'Средний', 
    color: 'text-amber-700', 
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-500'
  },
  low: { 
    label: 'Низкий', 
    color: 'text-blue-700', 
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-500'
  }
};

export function SummaryPanel({ sections, clientName, isOpen, onClose }: SummaryPanelProps) {
  const [expandedIssues, setExpandedIssues] = useState<Record<string, boolean>>({});
  
  const issues = useMemo(() => {
    const allIssues: {
      id: string;
      title: string;
      section: string;
      status: 'warning' | 'fail';
      priority?: Priority;
      recommendation?: string;
      notes?: string;
    }[] = [];
    
    sections.forEach(section => {
      section.items.forEach(item => {
        if (item.status === 'warning' || item.status === 'fail') {
          allIssues.push({
            id: item.id,
            title: item.title,
            section: section.title,
            status: item.status,
            priority: item.priority,
            recommendation: item.recommendation,
            notes: item.notes
          });
        }
      });
    });
    
    // Sort by priority
    return allIssues.sort((a, b) => {
      const aPriority = priorityOrder.indexOf(a.priority || 'low');
      const bPriority = priorityOrder.indexOf(b.priority || 'low');
      return aPriority - bPriority;
    });
  }, [sections]);
  
  const recommendations = useMemo(() => {
    return sections
      .flatMap(s => s.items)
      .filter(item => item.recommendation && item.recommendation.trim() !== '')
      .map(item => ({
        id: item.id,
        title: item.title,
        recommendation: item.recommendation!,
        priority: item.priority
      }));
  }, [sections]);
  
  const toggleIssue = (id: string) => {
    setExpandedIssues(prev => ({ ...prev, [id]: !prev[id] }));
  };
  
  const copyToClipboard = () => {
    const text = generateReportText(sections, clientName);
    navigator.clipboard.writeText(text);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-16 h-[calc(100vh-64px)] w-[400px] bg-white border-l border-slate-200 shadow-xl z-40 overflow-y-auto">
      <div className="sticky top-0 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between z-10">
        <h3 className="font-semibold text-slate-800 flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-500" />
          Сводка аудита
        </h3>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={copyToClipboard} className="h-8 px-2">
            <Copy className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-8 px-2">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <div className="p-4 space-y-4">
        {/* Critical Issues */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              Проблемы ({issues.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {issues.length === 0 ? (
              <div className="flex items-center gap-2 text-emerald-600 py-2">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm">Проблем не обнаружено</span>
              </div>
            ) : (
              <div className="space-y-2">
                {issues.map((issue) => (
                  <div 
                    key={issue.id} 
                    className={cn(
                      "border rounded-lg overflow-hidden",
                      issue.status === 'fail' ? "border-red-200" : "border-amber-200"
                    )}
                  >
                    <button
                      onClick={() => toggleIssue(issue.id)}
                      className={cn(
                        "w-full px-3 py-2 flex items-start gap-2 text-left",
                        issue.status === 'fail' ? "bg-red-50" : "bg-amber-50"
                      )}
                    >
                      <div className={cn(
                        "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                        issue.status === 'fail' ? "bg-red-500" : "bg-amber-500"
                      )}>
                        {issue.status === 'fail' ? (
                          <span className="text-white text-xs font-bold">!</span>
                        ) : (
                          <span className="text-white text-xs">?</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={cn(
                          "text-sm font-medium",
                          issue.status === 'fail' ? "text-red-800" : "text-amber-800"
                        )}>
                          {issue.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {issue.section}
                        </p>
                        {issue.priority && (
                          <Badge 
                            variant="secondary" 
                            className={cn(
                              "mt-1 text-xs",
                              priorityConfig[issue.priority].bgColor,
                              priorityConfig[issue.priority].color
                            )}
                          >
                            <Flag className="w-3 h-3 mr-1" />
                            {priorityConfig[issue.priority].label}
                          </Badge>
                        )}
                      </div>
                      {expandedIssues[issue.id] ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </button>
                    
                    {expandedIssues[issue.id] && (
                      <div className="px-3 py-2 bg-white border-t border-slate-100">
                        {issue.notes && (
                          <div className="mb-2">
                            <p className="text-xs font-medium text-slate-500 mb-1">Заметки:</p>
                            <p className="text-sm text-slate-700">{issue.notes}</p>
                          </div>
                        )}
                        {issue.recommendation && (
                          <div>
                            <p className="text-xs font-medium text-slate-500 mb-1">Рекомендация:</p>
                            <p className="text-sm text-slate-700">{issue.recommendation}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        
        {/* Recommendations */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              Рекомендации ({recommendations.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recommendations.length === 0 ? (
              <p className="text-sm text-slate-500 py-2">
                Нет добавленных рекомендаций
              </p>
            ) : (
              <div className="space-y-2">
                {recommendations.map((rec) => (
                  <div 
                    key={rec.id}
                    className="p-3 bg-slate-50 rounded-lg border border-slate-100"
                  >
                    <p className="text-sm font-medium text-slate-800">
                      {rec.title}
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      {rec.recommendation}
                    </p>
                    {rec.priority && (
                      <Badge 
                        variant="secondary" 
                        className={cn(
                          "mt-2 text-xs",
                          priorityConfig[rec.priority].bgColor,
                          priorityConfig[rec.priority].color
                        )}
                      >
                        {priorityConfig[rec.priority].label}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function generateReportText(sections: AuditSection[], clientName: string): string {
  const date = new Date().toLocaleDateString('ru-RU');
  let report = `DV360 AUDIT REPORT\n`;
  report += `==================\n\n`;
  report += `Клиент: ${clientName || 'Не указан'}\n`;
  report += `Дата: ${date}\n\n`;
  
  sections.forEach(section => {
    const checkedItems = section.items.filter(i => i.status !== 'pending');
    const issues = section.items.filter(i => i.status === 'warning' || i.status === 'fail');
    
    report += `${section.number}. ${section.title.toUpperCase()}\n`;
    report += `${'-'.repeat(section.title.length + 4)}\n`;
    report += `Проверено: ${checkedItems.length}/${section.items.length}\n`;
    report += `Проблем: ${issues.length}\n\n`;
    
    if (issues.length > 0) {
      report += `Проблемы:\n`;
      issues.forEach(item => {
        report += `  [${item.status === 'fail' ? 'КРИТИЧНО' : 'ВНИМАНИЕ'}] ${item.title}\n`;
        if (item.recommendation) {
          report += `  → ${item.recommendation}\n`;
        }
        report += `\n`;
      });
    }
    
    report += `\n`;
  });
  
  return report;
}
