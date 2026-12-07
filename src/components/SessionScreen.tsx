import { ArrowRight, BookOpen, CheckCircle2, Clock, Pencil, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import {
  MOCK_PRACTICE_ENTRIES,
  PracticeEntry,
  RegisteredUser,
  SubscriptionOrder,
  TRAINING_MODULES,
  TrainingModule,
} from '../data/firstlineData';
import { BrandLogoMark } from './SketchImage';

interface SessionScreenProps {
  user: RegisteredUser;
  order: SubscriptionOrder;
  onBackToLanding: () => void;
}

export function SessionScreen({ user, order, onBackToLanding }: SessionScreenProps) {
  const [viewMode, setViewMode] = useState<'empty' | 'populated'>('empty');
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>([]);
  const [activeModule, setActiveModule] = useState<TrainingModule | null>(null);
  const [customPractices, setCustomPractices] = useState<PracticeEntry[]>([]);

  const isPopulatedMode = viewMode === 'populated';

  const displayedPractices: PracticeEntry[] = isPopulatedMode
    ? [...customPractices, ...MOCK_PRACTICE_ENTRIES]
    : customPractices;

  const displayedCompletedIds = isPopulatedMode
    ? Array.from(new Set(['mod-01', 'mod-02', ...completedModuleIds]))
    : completedModuleIds;

  const totalMinutes = displayedPractices.reduce((sum, item) => sum + item.durationMinutes, 0);

  const handleCompleteModule = (mod: TrainingModule) => {
    if (!completedModuleIds.includes(mod.id)) {
      setCompletedModuleIds((prev) => [...prev, mod.id]);
    }
    const alreadyLogged = customPractices.some((p) => p.moduleNumber === mod.number);
    if (!alreadyLogged) {
      setCustomPractices((prev) => [
        {
          id: `user-prac-${mod.id}`,
          moduleNumber: mod.number,
          title: `Práctica completada: ${mod.title}`,
          dateLabel: 'Recién registrada',
          durationMinutes: parseInt(mod.duration, 10) || 15,
          medium: mod.material,
          mentorNote: 'Ejercicio registrado en tu libreta. Listo para el siguiente módulo.',
        },
        ...prev,
      ]);
    }
    setActiveModule(null);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {/* Top Session Bar */}
      <header className="w-full border-b border-surface-variant bg-surface/90 backdrop-blur-xl sticky top-0 z-30">
        <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <BrandLogoMark className="h-8 w-auto object-contain" />
            <span className="font-display text-xl text-on-surface font-bold tracking-tight whitespace-nowrap">
              Firstline{' '}
              <span className="text-pencil-orange text-xs font-semibold tracking-wider ml-1">
                Sesión
              </span>
            </span>
          </div>

          {/* State Toggle: Empty vs Populated Mock Data */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface-container-high shadow-[2px_2px_0px_#0A0A0C]"
            role="tablist"
            aria-label="Modo de visualización de la sesión"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'empty'}
              onClick={() => setViewMode('empty')}
              className={`px-3 py-1.5 rounded text-xs font-display font-bold transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'empty'
                  ? 'bg-surface text-on-surface'
                  : 'text-sketch-lead hover:text-on-surface'
              }`}
            >
              Estado vacío (Inicio)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'populated'}
              onClick={() => setViewMode('populated')}
              className={`px-3 py-1.5 rounded text-xs font-display font-bold transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'populated'
                  ? 'bg-pencil-orange text-pure-white'
                  : 'text-sketch-lead hover:text-on-surface'
              }`}
            >
              Estado con datos (Mock)
            </button>
          </div>

          <button
            type="button"
            onClick={onBackToLanding}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container-high text-on-surface font-display text-xs font-semibold hover:bg-surface-bright transition-colors cursor-pointer whitespace-nowrap"
          >
            Ver landing
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-12 py-10 space-y-10">
        {/* Session Welcome Header + Metrics */}
        <section className="bg-surface-container rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_#0A0A0C] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-display">
              <span className="text-electric-lime font-bold">Sesión activa</span>
              <span className="text-sketch-lead" aria-hidden="true">
                ·
              </span>
              <span className="text-on-surface-variant">{order.tier.name}</span>
              <span className="text-sketch-lead" aria-hidden="true">
                ·
              </span>
              <span className="text-sketch-lead">{order.folio}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-on-surface tracking-tight">
              Hola, {user.name}. Tu mesa de dibujo está lista.
            </h1>
            <p className="font-body text-sm sm:text-base text-on-surface-variant">
              Ruta inicial asignada para: <span className="text-on-surface font-semibold">{user.level}</span>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-surface-container-lowest p-4 rounded-xl text-center">
              <div className="font-display text-2xl font-bold text-pencil-orange tabular-nums">
                {displayedCompletedIds.length}/4
              </div>
              <div className="font-body text-xs text-sketch-lead mt-0.5">Módulos</div>
            </div>
            <div className="bg-surface-container-lowest p-4 rounded-xl text-center">
              <div className="font-display text-2xl font-bold text-electric-lime tabular-nums">
                {displayedPractices.length}
              </div>
              <div className="font-body text-xs text-sketch-lead mt-0.5">Prácticas</div>
            </div>
            <div className="bg-surface-container-lowest p-4 rounded-xl text-center">
              <div className="font-display text-2xl font-bold text-cerulean-blue tabular-nums">
                {totalMinutes}m
              </div>
              <div className="font-body text-xs text-sketch-lead mt-0.5">Tiempo</div>
            </div>
          </div>
        </section>

        {/* Active Lesson Exercise Card (if user opened a lesson) */}
        {activeModule && (
          <section className="bg-surface-container-high border border-pencil-orange rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_#0A0A0C] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-display font-bold text-pencil-orange">
                <PlayCircle className="w-4 h-4" aria-hidden="true" />
                <span>LECCIÓN EN CURSO · MÓDULO {activeModule.number}</span>
              </div>
              <span className="font-display text-xs text-sketch-lead tabular-nums">
                {activeModule.duration} · {activeModule.material}
              </span>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-on-surface">
                {activeModule.title}
              </h2>
              <p className="font-body text-sm text-on-surface-variant mt-1">
                {activeModule.objective}
              </p>
            </div>

            <div className="bg-paper-card text-carbon-black p-4 rounded-xl">
              <div className="font-display text-xs font-bold uppercase tracking-wide text-pencil-orange mb-1">
                Ejercicio práctico en papel
              </div>
              <p className="font-body text-sm font-semibold">{activeModule.exercisePrompt}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleCompleteModule(activeModule)}
                className="inline-flex items-center gap-2 bg-pencil-orange text-pure-white font-display text-sm font-bold px-6 py-3 rounded-lg shadow-[4px_4px_0px_#0A0A0C] cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Marcar práctica como completada</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveModule(null)}
                className="px-4 py-3 rounded-lg bg-surface-container text-on-surface font-display text-sm font-semibold cursor-pointer"
              >
                Pausar
              </button>
            </div>
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Curriculum Modules */}
          <section className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-on-surface">
                Ruta de formación inicial
              </h2>
              <span className="font-display text-xs text-sketch-lead">4 módulos base</span>
            </div>

            <div className="space-y-4">
              {TRAINING_MODULES.map((mod) => {
                const isDone = displayedCompletedIds.includes(mod.id);
                return (
                  <div
                    key={mod.id}
                    className="bg-surface-container rounded-xl p-5 shadow-[4px_4px_0px_#0A0A0C] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-display">
                        <span className="font-bold text-pencil-orange tabular-nums">
                          Módulo {mod.number}
                        </span>
                        <span className="text-sketch-lead" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-sketch-lead tabular-nums">{mod.duration}</span>
                        <span className="text-sketch-lead" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-sketch-lead">{mod.material}</span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-on-surface">
                        {mod.title}
                      </h3>
                      <p className="font-body text-sm text-on-surface-variant">{mod.objective}</p>
                    </div>

                    <div className="shrink-0">
                      {isDone ? (
                        <button
                          type="button"
                          onClick={() => setActiveModule(mod)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-electric-lime/15 text-electric-lime font-display text-xs font-bold cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Completado · Repasar</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveModule(mod)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-surface-container-high hover:bg-pencil-orange text-on-surface hover:text-pure-white font-display text-xs font-bold shadow-[2px_2px_0px_#0A0A0C] transition-colors cursor-pointer"
                        >
                          <span>Iniciar lección</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Right 5 cols: Practice Log (Empty State vs Populated Mock Data State) */}
          <section className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-on-surface">
                Libreta de prácticas
              </h2>
              <span className="font-display text-xs text-sketch-lead tabular-nums">
                {displayedPractices.length} registros
              </span>
            </div>

            {displayedPractices.length === 0 ? (
              /* EMPTY STATE */
              <div className="bg-surface-container rounded-xl p-8 shadow-[4px_4px_0px_#0A0A0C] text-center space-y-4 border border-dashed border-surface-variant">
                <div className="w-14 h-14 mx-auto rounded-xl bg-surface-container-high flex items-center justify-center text-pencil-orange">
                  <BookOpen className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-on-surface">
                    Tu libreta aún está en blanco
                  </h3>
                  <p className="font-body text-sm text-sketch-lead leading-relaxed">
                    Todavía no has completado tu primera práctica. Inicia el Módulo 01 para
                    registrar tu primer trazo en esta sesión.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModule(TRAINING_MODULES[0])}
                  className="inline-flex items-center gap-2 bg-pencil-orange text-pure-white font-display text-sm font-bold px-5 py-3 rounded-lg shadow-[4px_4px_0px_#0A0A0C] cursor-pointer"
                >
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                  <span>Comenzar Módulo 01</span>
                </button>
              </div>
            ) : (
              /* POPULATED STATE (Mock data) */
              <div className="space-y-3">
                {displayedPractices.map((entry) => (
                  <article
                    key={entry.id}
                    className="bg-surface-container rounded-xl p-4 shadow-[4px_4px_0px_#0A0A0C] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-display">
                      <span className="text-pencil-orange font-bold tabular-nums">
                        Módulo {entry.moduleNumber} · {entry.medium}
                      </span>
                      <span className="text-sketch-lead inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {entry.durationMinutes} min · {entry.dateLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold text-on-surface">
                      {entry.title}
                    </h3>
                    <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                      <strong className="text-electric-lime font-display">Mentor:</strong>{' '}
                      {entry.mentorNote}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
