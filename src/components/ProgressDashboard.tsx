import { useMemo } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  XCircle, 
  Circle,
  TrendingUp,
  ClipboardList,
  AlertTriangle
} from 'lucide-react';
import type { AuditSection } from '@/types/audit';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ProgressDashboardProps {
  sections: AuditSection[];
}

export function ProgressDashboard({ sections }: ProgressDashboardProps) {
  const stats = useMemo(() => {
    const allItems = sections.flatMap(s => s.items);
    const total = allItems.length;
    const checked = allItems.filter(i => i.status !== 'pending').length;
    const passed = allItems.filter(i => i.status === 'pass').length;
    const warning = allItems.filter(i => i.status === 'warning').length;
    const failed = allItems.filter(i => i.status === 'fail').length;
    const percentage = total > 0 ? (checked / total) * 100 : 0;
    
    return { total, checked, passed, warning, failed, percentage };
  }, [sections]);
  
  const sectionProgress = useMemo(() => {
    return sections.map(section => {
      const items = section.items;
      const checked = items.filter(i => i.status !== 'pending').length;
      const percentage = items.length > 0 ? (checked / items.length) * 100 : 0;
      return { ...section, checked, percentage };
    });
  }, [sections]);

  // Calculate circular progress
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (stats.percentage / 100) * circumference;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Overall Progress Card */}
      <Card className="lg:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Общий прогресс аудита
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            {/* Circular Progress */}
            <div className="relative w-28 h-28 flex-shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="8"
                />
                {/* Progress circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-slate-800">
                  {Math.round(stats.percentage)}%
                </span>
                <span className="text-xs text-slate-500">
                  {stats.checked}/{stats.total}
                </span>
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className="flex-1 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 p-2.5 bg-emerald-50 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <div>
                  <p className="text-lg font-semibold text-emerald-700">{stats.passed}</p>
                  <p className="text-xs text-emerald-600">Соответствует</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 p-2.5 bg-amber-50 rounded-lg">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                <div>
                  <p className="text-lg font-semibold text-amber-700">{stats.warning}</p>
                  <p className="text-xs text-amber-600">Внимание</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 p-2.5 bg-red-50 rounded-lg">
                <XCircle className="w-5 h-5 text-red-500" />
                <div>
                  <p className="text-lg font-semibold text-red-700">{stats.failed}</p>
                  <p className="text-xs text-red-600">Критическое</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-lg">
                <Circle className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="text-lg font-semibold text-slate-700">
                    {stats.total - stats.checked}
                  </p>
                  <p className="text-xs text-slate-600">Не проверено</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Issues Summary */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Проблемы
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Критические</span>
              <span className={cn(
                "px-2 py-0.5 rounded-full text-sm font-semibold",
                stats.failed > 0 ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-500"
              )}>
                {stats.failed}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Требуют внимания</span>
              <span className={cn(
                "px-2 py-0.5 rounded-full text-sm font-semibold",
                stats.warning > 0 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"
              )}>
                {stats.warning}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Всего проверено</span>
              <span className="px-2 py-0.5 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
                {stats.checked}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section Progress */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-blue-500" />
            По разделам
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-[140px] overflow-y-auto">
            {sectionProgress.map((section) => (
              <div key={section.id} className="flex items-center gap-2">
                <span className="text-xs text-slate-500 w-5">{section.number}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs text-slate-600 truncate max-w-[100px]">
                      {section.title}
                    </span>
                    <span className="text-xs text-slate-500">
                      {section.checked}/{section.items.length}
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        section.percentage === 100 ? "bg-emerald-500" : "bg-blue-500"
                      )}
                      style={{ width: `${section.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
