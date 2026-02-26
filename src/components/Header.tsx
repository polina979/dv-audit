import { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Save, 
  Download, 
  Calendar,
  CheckCircle2,
  RotateCcw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface HeaderProps {
  clientName: string;
  onClientNameChange: (name: string) => void;
  onSave: () => void;
  onExport: () => void;
  onReset: () => void;
  lastSaved?: string;
  isSaving?: boolean;
}

export function Header({ 
  clientName, 
  onClientNameChange, 
  onSave, 
  onExport,
  onReset,
  lastSaved,
  isSaving = false
}: HeaderProps) {
  const [currentDate, setCurrentDate] = useState('');
  
  useEffect(() => {
    const now = new Date();
    setCurrentDate(now.toLocaleDateString('ru-RU', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    }));
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left: Logo & Title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-sm">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800 leading-tight">
                DV360 Audit
              </h1>
              <p className="text-xs text-slate-500">Dashboard</p>
            </div>
          </div>
          
          <div className="h-8 w-px bg-slate-200 mx-2" />
          
          {/* Client Name Input */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Клиент:</span>
            <Input
              value={clientName}
              onChange={(e) => onClientNameChange(e.target.value)}
              placeholder="Название клиента"
              className="w-64 h-9 text-sm"
            />
          </div>
          
          {/* Date */}
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Calendar className="w-4 h-4" />
            <span>{currentDate}</span>
          </div>
        </div>
        
        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Last Saved Indicator */}
          {lastSaved && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 mr-2">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Сохранено {lastSaved}</span>
            </div>
          )}
          
          {/* Reset Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            className="gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            Сбросить
          </Button>
          
          {/* Save Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onSave}
            disabled={isSaving}
            className={cn(
              "gap-1.5",
              isSaving && "opacity-70"
            )}
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Сохранение...' : 'Сохранить'}
          </Button>
          
          {/* Export Button */}
          <Button
            variant="default"
            size="sm"
            onClick={onExport}
            className="gap-1.5 bg-blue-600 hover:bg-blue-700"
          >
            <Download className="w-4 h-4" />
            Экспорт
          </Button>
        </div>
      </div>
    </header>
  );
}
