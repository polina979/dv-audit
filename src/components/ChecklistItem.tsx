import { useState } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  XCircle, 
  Circle, 
  MessageSquare, 
  ChevronDown,
  Flag,
  Tag
} from 'lucide-react';
import type { AuditItem, AuditStatus, Priority } from '@/types/audit';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

interface ChecklistItemProps {
  item: AuditItem;
  onStatusChange: (id: string, status: AuditStatus) => void;
  onNotesChange: (id: string, notes: string) => void;
  onRecommendationChange: (id: string, recommendation: string) => void;
  onPriorityChange: (id: string, priority: Priority) => void;
}

const statusConfig: Record<AuditStatus, { 
  icon: React.ElementType; 
  label: string; 
  color: string;
  bgColor: string;
  borderColor: string;
}> = {
  pending: { 
    icon: Circle, 
    label: 'Не проверено', 
    color: 'text-slate-400',
    bgColor: 'bg-slate-50',
    borderColor: 'border-slate-200'
  },
  pass: { 
    icon: CheckCircle2, 
    label: 'Соответствует', 
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200'
  },
  warning: { 
    icon: AlertCircle, 
    label: 'Требует внимания', 
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200'
  },
  fail: { 
    icon: XCircle, 
    label: 'Критическое', 
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200'
  }
};

const priorityConfig: Record<Priority, { label: string; color: string; bgColor: string }> = {
  low: { label: 'Низкий', color: 'text-blue-600', bgColor: 'bg-blue-50' },
  medium: { label: 'Средний', color: 'text-amber-600', bgColor: 'bg-amber-50' },
  high: { label: 'Высокий', color: 'text-red-600', bgColor: 'bg-red-50' }
};

export function ChecklistItem({ 
  item, 
  onStatusChange, 
  onNotesChange,
  onRecommendationChange,
  onPriorityChange
}: ChecklistItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [localNotes, setLocalNotes] = useState(item.notes || '');
  const [localRecommendation, setLocalRecommendation] = useState(item.recommendation || '');
  
  const currentStatus = statusConfig[item.status];
  const StatusIcon = currentStatus.icon;
  
  const cycleStatus = () => {
    const statuses: AuditStatus[] = ['pending', 'pass', 'warning', 'fail'];
    const currentIndex = statuses.indexOf(item.status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    onStatusChange(item.id, statuses[nextIndex]);
  };
  
  const handleNotesBlur = () => {
    onNotesChange(item.id, localNotes);
  };
  
  const handleRecommendationBlur = () => {
    onRecommendationChange(item.id, localRecommendation);
  };

  return (
    <div 
      className={cn(
        "border rounded-xl transition-all duration-200 overflow-hidden",
        currentStatus.borderColor,
        item.status !== 'pending' && currentStatus.bgColor,
        "bg-white hover:shadow-sm"
      )}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Status Button */}
          <button
            onClick={cycleStatus}
            className={cn(
              "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-150 hover:scale-105",
              currentStatus.bgColor,
              currentStatus.color
            )}
            title={currentStatus.label}
          >
            <StatusIcon className="w-5 h-5" />
          </button>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className={cn(
                  "text-sm font-medium",
                  item.status === 'pending' ? "text-slate-700" : "text-slate-900"
                )}>
                  {item.title}
                </h4>
                {item.description && (
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                )}
                
                {/* Tags */}
                <div className="flex items-center gap-2 mt-2">
                  {item.priority && (
                    <Badge 
                      variant="secondary" 
                      className={cn(
                        "text-xs font-medium",
                        priorityConfig[item.priority].bgColor,
                        priorityConfig[item.priority].color
                      )}
                    >
                      <Flag className="w-3 h-3 mr-1" />
                      {priorityConfig[item.priority].label}
                    </Badge>
                  )}
                  {item.tags?.map((tag, idx) => (
                    <Badge 
                      key={idx} 
                      variant="outline" 
                      className="text-xs text-slate-500"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpanded(!expanded)}
                  className={cn(
                    "h-8 px-2",
                    (item.notes || item.recommendation) && "text-blue-600"
                  )}
                >
                  <MessageSquare className="w-4 h-4 mr-1" />
                  {(item.notes || item.recommendation) ? 'Изменить' : 'Заметки'}
                  <ChevronDown className={cn(
                    "w-4 h-4 ml-1 transition-transform",
                    expanded && "rotate-180"
                  )} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Expanded Content */}
      {expanded && (
        <div className="px-4 pb-4 border-t border-slate-100 pt-3">
          <div className="space-y-4">
            {/* Priority Selector */}
            <div>
              <label className="text-xs font-medium text-slate-500 mb-2 block">
                Приоритет
              </label>
              <div className="flex gap-2">
                {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                  <button
                    key={p}
                    onClick={() => onPriorityChange(item.id, p)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                      item.priority === p
                        ? cn(priorityConfig[p].bgColor, priorityConfig[p].color, "ring-1 ring-current")
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    )}
                  >
                    {priorityConfig[p].label}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Notes */}
            <div>
              <label className="text-xs font-medium text-slate-500 mb-2 block">
                Заметки аудитора
              </label>
              <Textarea
                value={localNotes}
                onChange={(e) => setLocalNotes(e.target.value)}
                onBlur={handleNotesBlur}
                placeholder="Добавьте заметки по этому пункту..."
                className="min-h-[80px] text-sm resize-none"
              />
            </div>
            
            {/* Recommendation */}
            <div>
              <label className="text-xs font-medium text-slate-500 mb-2 block">
                Рекомендация
              </label>
              <Textarea
                value={localRecommendation}
                onChange={(e) => setLocalRecommendation(e.target.value)}
                onBlur={handleRecommendationBlur}
                placeholder="Введите рекомендацию по исправлению..."
                className="min-h-[80px] text-sm resize-none"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
