import { 
  Building2, 
  Settings, 
  Target, 
  LayoutGrid, 
  Image, 
  Users, 
  Handshake, 
  DollarSign,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  XCircle
} from 'lucide-react';
import type { AuditSection } from '@/types/audit';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Settings,
  Target,
  LayoutGrid,
  Image,
  Users,
  Handshake,
  DollarSign
};

interface SidebarProps {
  sections: AuditSection[];
  activeSection: string;
  onSectionClick: (sectionId: string) => void;
  collapsed?: boolean;
}

function getSectionStats(items: AuditSection['items']) {
  const total = items.length;
  const checked = items.filter(i => i.status !== 'pending').length;
  const passed = items.filter(i => i.status === 'pass').length;
  const warning = items.filter(i => i.status === 'warning').length;
  const failed = items.filter(i => i.status === 'fail').length;
  return { total, checked, passed, warning, failed };
}

export function Sidebar({ sections, activeSection, onSectionClick, collapsed = false }: SidebarProps) {
  return (
    <aside 
      className={cn(
        "fixed left-0 top-16 h-[calc(100vh-64px)] bg-slate-50 border-r border-slate-200 overflow-y-auto transition-all duration-300 z-40",
        collapsed ? "w-[60px]" : "w-[280px]"
      )}
    >
      <div className="p-3">
        {!collapsed && (
          <div className="px-3 py-2 mb-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Разделы аудита
            </h3>
          </div>
        )}
        
        <nav className="space-y-1">
          {sections.map((section) => {
            const Icon = iconMap[section.icon] || Building2;
            const stats = getSectionStats(section.items);
            const isActive = activeSection === section.id;
            const progress = stats.total > 0 ? (stats.checked / stats.total) * 100 : 0;
            
            return (
              <button
                key={section.id}
                onClick={() => onSectionClick(section.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 group",
                  isActive 
                    ? "bg-blue-50 text-blue-700 border-l-3 border-blue-500" 
                    : "hover:bg-slate-100 text-slate-700"
                )}
              >
                <Icon className={cn(
                  "w-5 h-5 flex-shrink-0",
                  isActive ? "text-blue-600" : "text-slate-500 group-hover:text-slate-700"
                )} />
                
                {!collapsed && (
                  <>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className={cn(
                          "text-sm font-medium truncate",
                          isActive && "text-blue-700"
                        )}>
                          {section.number}. {section.title}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className={cn(
                              "h-full rounded-full transition-all duration-500",
                              progress === 100 ? "bg-emerald-500" : "bg-blue-500"
                            )}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500">
                          {stats.checked}/{stats.total}
                        </span>
                      </div>
                      
                      {stats.checked > 0 && (
                        <div className="flex items-center gap-1 mt-1.5">
                          {stats.passed > 0 && (
                            <span className="flex items-center gap-0.5 text-xs text-emerald-600">
                              <CheckCircle2 className="w-3 h-3" />
                              {stats.passed}
                            </span>
                          )}
                          {stats.warning > 0 && (
                            <span className="flex items-center gap-0.5 text-xs text-amber-600">
                              <AlertCircle className="w-3 h-3" />
                              {stats.warning}
                            </span>
                          )}
                          {stats.failed > 0 && (
                            <span className="flex items-center gap-0.5 text-xs text-red-600">
                              <XCircle className="w-3 h-3" />
                              {stats.failed}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    
                    <ChevronRight className={cn(
                      "w-4 h-4 text-slate-400 transition-transform",
                      isActive && "rotate-90 text-blue-500"
                    )} />
                  </>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
