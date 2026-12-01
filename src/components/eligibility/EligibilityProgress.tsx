import { Check } from 'lucide-react';

interface StepItem {
  number: number;
  title: string;
  subtitle: string;
}

const STEPS: StepItem[] = [
  { number: 1, title: 'Basic Info', subtitle: 'Domicile & category' },
  { number: 2, title: 'Financial', subtitle: 'Family income' },
  { number: 3, title: 'Academic', subtitle: 'Course & institution' },
  { number: 4, title: 'Additional', subtitle: 'Optional criteria' },
];

interface EligibilityProgressProps {
  currentStep: number;
  highestVisitedStep: number;
  onSelectStep: (step: number) => void;
}

export function EligibilityProgress({
  currentStep,
  highestVisitedStep,
  onSelectStep,
}: EligibilityProgressProps) {
  const progressPercent = Math.round(((currentStep - 1) / (STEPS.length - 1)) * 100);

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
        <span className="font-semibold text-navy-900">
          Step {currentStep} of {STEPS.length}
        </span>
        <span className="font-mono tabular-nums">{progressPercent}% complete</span>
      </div>

      {/* Slim progress track */}
      <div
        className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden mb-5"
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-label={`Eligibility form step ${currentStep} of ${STEPS.length}`}
      >
        <div
          className="h-full bg-teal-700 transition-all duration-200"
          style={{ width: `${Math.max(12, (currentStep / STEPS.length) * 100)}%` }}
        />
      </div>

      <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {STEPS.map((step) => {
          const isCurrent = step.number === currentStep;
          const isCompleted = step.number < currentStep;
          const canJump = step.number <= highestVisitedStep && !isCurrent;

          return (
            <li key={step.number}>
              <button
                type="button"
                disabled={!canJump}
                onClick={() => canJump && onSelectStep(step.number)}
                className={`w-full rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  isCurrent
                    ? 'border-navy-900 bg-navy-50/70'
                    : isCompleted
                      ? 'border-slate-200 bg-white hover:border-teal-600'
                      : 'border-slate-200 bg-slate-50/60 opacity-70 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold shrink-0 ${
                      isCompleted
                        ? 'bg-teal-700 text-white'
                        : isCurrent
                          ? 'bg-navy-900 text-white'
                          : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      step.number
                    )}
                  </span>
                  <span className="text-xs font-semibold text-slate-900 truncate">
                    {step.title}
                  </span>
                </div>
                <p className="mt-0.5 pl-7 text-[11px] text-slate-500 truncate">
                  {step.subtitle}
                </p>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
