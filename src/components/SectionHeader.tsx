import { useMemo } from 'react';
import { ChevronDown, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import type { AuditSection } from '@/types/audit';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  section: AuditSection;
  isExpanded: boolean;
  onToggle: () => void;
}

export function SectionHeader({ section, isExpanded, onToggle }: SectionHeaderProps) {
  const stats = useMemo(() => {
    const total = section.items.length;
    const checked = section.items.filter(i => i.status !== 'pending').length;
    const passed = section.items.filter(i => i.status === 'pass').length;
    const warning = section.items.filter(i => i.status === 'warning').length;
    const failed = section.items.filter(i => i.status === 'fail').length;
    const percentage = total > 0 ? (checked / total) * 100 : 0;
    
    return { total, checked, passed, warning, failed, percentage };
  }, [section.items]);

  return (
    <div 
      className={cn(
        "sticky top-0 z-30 bg-white border-b border-slate-200 transition-shadow duration-200",
        isExpanded && "shadow-sm"
      )}
    >
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          {/* Section Number */}
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold transition-colors",
            stats.percentage === 100 
              ? "bg-emerald-100 text-emerald-700" 
              : "bg-blue-100 text-blue-700"
          )}>
            {String(section.number).padStart(2, '0')}
          </div>
          
          {/* Title & Description */}
          <div className="text-left">
            <h2 className="text-lg font-semibold text-slate-800">
              {section.title}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {section.description}
            </p>
          </div>
        </div>
        
        {/* Progress & Stats */}
        <div className="flex items-center gap-6">
          {/* Stats */}
          <div className="flex items-center gap-3">
            {stats.passed > 0 && (
              <div className="flex items-center gap-1 text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-sm font-medium">{stats.passed}</span>
              </div>
            )}
            {stats.warning > 0 && (
              <div className="flex items-center gap-1 text-amber-600">
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm font-medium">{stats.warning}</span>
              </div>
            )}
            {stats.failed > 0 && (
              <div className="flex items-center gap-1 text-red-600">
                <XCircle className="w-4 h-4" />
                <span className="text-sm font-medium">{stats.failed}</span>
              </div>
            )}
          </div>
          
          {/* Progress Bar */}
          <div className="w-32">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-500">
                {stats.checked}/{stats.total}
              </span>
              <span className={cn(
                "text-xs font-medium",
                stats.percentage === 100 ? "text-emerald-600" : "text-blue-600"
              )}>
                {Math.round(stats.percentage)}%
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={cn(
                  "h-full rounded-full transition-all duration-500",
                  stats.percentage === 100 ? "bg-emerald-500" : "bg-blue-500"
                )}
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
          </div>
          
          {/* Expand/Collapse Icon */}
          <ChevronDown className={cn(
            "w-5 h-5 text-slate-400 transition-transform duration-200",
            isExpanded && "rotate-180"
          )} />
        </div>
      </button>
    </div>
  );
}
