import { useState, useRef, useEffect } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { SectionHeader } from '@/components/SectionHeader';
import { ChecklistItem } from '@/components/ChecklistItem';
import { ProgressDashboard } from '@/components/ProgressDashboard';
import { SummaryPanel } from '@/components/SummaryPanel';
import { useAudit } from '@/hooks/useAudit';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

function App() {
  const {
    sections,
    clientName,
    lastSaved,
    isSaving,
    stats,
    setClientName,
    handleStatusChange,
    handleNotesChange,
    handleRecommendationChange,
    handlePriorityChange,
    handleSave,
    handleExport,
    handleReset
  } = useAudit();

  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id || '');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    // Expand first section by default
    const initial: Record<string, boolean> = {};
    if (sections[0]) {
      initial[sections[0].id] = true;
    }
    return initial;
  });
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = sectionRefs.current[sectionId];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = sectionRefs.current[section.id];
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header
        clientName={clientName}
        onClientNameChange={setClientName}
        onSave={handleSave}
        onExport={handleExport}
        onReset={handleReset}
        lastSaved={lastSaved}
        isSaving={isSaving}
      />

      {/* Sidebar */}
      <Sidebar
        sections={sections}
        activeSection={activeSection}
        onSectionClick={scrollToSection}
        collapsed={sidebarCollapsed}
      />

      {/* Mobile Sidebar Toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        className="fixed bottom-4 left-4 z-50 lg:hidden shadow-lg"
      >
        {sidebarCollapsed ? <Menu className="w-4 h-4" /> : <X className="w-4 h-4" />}
      </Button>

      {/* Main Content */}
      <main 
        className={cn(
          "pt-16 min-h-screen transition-all duration-300",
          sidebarCollapsed ? "ml-[60px]" : "ml-[280px]"
        )}
      >
        <div className="px-8 py-6">
          {/* Progress Dashboard */}
          <ProgressDashboard sections={sections} />

          {/* Summary Toggle Button */}
          <div className="flex justify-end mb-4">
            <Button
              variant="outline"
              onClick={() => setSummaryOpen(!summaryOpen)}
              className="gap-2"
            >
              <FileText className="w-4 h-4" />
              {summaryOpen ? 'Закрыть сводку' : 'Открыть сводку'}
            </Button>
          </div>

          {/* Audit Sections */}
          <div className="space-y-6">
            {sections.map((section) => (
              <div
                key={section.id}
                ref={el => { sectionRefs.current[section.id] = el; }}
                id={section.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden scroll-mt-20"
              >
                <SectionHeader
                  section={section}
                  isExpanded={expandedSections[section.id] || false}
                  onToggle={() => toggleSection(section.id)}
                />
                
                {expandedSections[section.id] && (
                  <div className="p-6 space-y-3">
                    {section.items.map((item) => (
                      <ChecklistItem
                        key={item.id}
                        item={item}
                        onStatusChange={(itemId, status) => 
                          handleStatusChange(section.id, itemId, status)
                        }
                        onNotesChange={(itemId, notes) => 
                          handleNotesChange(section.id, itemId, notes)
                        }
                        onRecommendationChange={(itemId, recommendation) => 
                          handleRecommendationChange(section.id, itemId, recommendation)
                        }
                        onPriorityChange={(itemId, priority) => 
                          handlePriorityChange(section.id, itemId, priority)
                        }
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          <footer className="mt-12 py-6 border-t border-slate-200">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <p>
                DV360 Audit Dashboard • {new Date().getFullYear()}
              </p>
              <p>
                Проверено: {stats.checked} из {stats.total} пунктов ({Math.round(stats.percentage)}%)
              </p>
            </div>
          </footer>
        </div>
      </main>

      {/* Summary Panel */}
      <SummaryPanel
        sections={sections}
        clientName={clientName}
        isOpen={summaryOpen}
        onClose={() => setSummaryOpen(false)}
      />
    </div>
  );
}

export default App;
