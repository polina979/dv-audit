import { useState, useEffect, useCallback, useMemo } from 'react';
import type { AuditSection, AuditStatus, Priority } from '@/types/audit';
import { initialAuditData } from '@/data/auditData';

const STORAGE_KEY = 'dv360-audit-data';

interface SavedAuditData {
  sections: AuditSection[];
  clientName: string;
  auditDate: string;
}

export function useAudit() {
  const [sections, setSections] = useState<AuditSection[]>(initialAuditData);
  const [clientName, setClientName] = useState('');
  const [lastSaved, setLastSaved] = useState<string | undefined>();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data: SavedAuditData = JSON.parse(saved);
        setSections(data.sections);
        setClientName(data.clientName);
        setLastSaved(new Date().toLocaleTimeString('ru-RU', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }));
      } catch (e) {
        console.error('Failed to load saved audit data:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Auto-save with debounce
  useEffect(() => {
    if (!isLoaded) return;
    
    const timeoutId = setTimeout(() => {
      saveToStorage();
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [sections, clientName, isLoaded]);

  const saveToStorage = useCallback(() => {
    setIsSaving(true);
    const data: SavedAuditData = {
      sections,
      clientName,
      auditDate: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setLastSaved(new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }));
    setIsSaving(false);
  }, [sections, clientName]);

  const handleStatusChange = useCallback((sectionId: string, itemId: string, status: AuditStatus) => {
    setSections(prev => prev.map(section => {
      if (section.id !== sectionId) return section;
      return {
        ...section,
        items: section.items.map(item => 
          item.id === itemId ? { ...item, status } : item
        )
      };
    }));
  }, []);

  const handleNotesChange = useCallback((sectionId: string, itemId: string, notes: string) => {
    setSections(prev => prev.map(section => {
      if (section.id !== sectionId) return section;
      return {
        ...section,
        items: section.items.map(item => 
          item.id === itemId ? { ...item, notes } : item
        )
      };
    }));
  }, []);

  const handleRecommendationChange = useCallback((sectionId: string, itemId: string, recommendation: string) => {
    setSections(prev => prev.map(section => {
      if (section.id !== sectionId) return section;
      return {
        ...section,
        items: section.items.map(item => 
          item.id === itemId ? { ...item, recommendation } : item
        )
      };
    }));
  }, []);

  const handlePriorityChange = useCallback((sectionId: string, itemId: string, priority: Priority) => {
    setSections(prev => prev.map(section => {
      if (section.id !== sectionId) return section;
      return {
        ...section,
        items: section.items.map(item => 
          item.id === itemId ? { ...item, priority } : item
        )
      };
    }));
  }, []);

  const handleSave = useCallback(() => {
    saveToStorage();
  }, [saveToStorage]);

  const handleExport = useCallback(() => {
    const data: SavedAuditData = {
      sections,
      clientName,
      auditDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dv360-audit-${clientName || 'export'}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [sections, clientName]);

  const handleReset = useCallback(() => {
    if (confirm('Вы уверены, что хотите сбросить все данные аудита?')) {
      setSections(initialAuditData);
      setClientName('');
      localStorage.removeItem(STORAGE_KEY);
      setLastSaved(undefined);
    }
  }, []);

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

  return {
    sections,
    clientName,
    lastSaved,
    isSaving,
    isLoaded,
    stats,
    setClientName,
    handleStatusChange,
    handleNotesChange,
    handleRecommendationChange,
    handlePriorityChange,
    handleSave,
    handleExport,
    handleReset
  };
}
