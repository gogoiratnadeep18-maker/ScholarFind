import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lock, RotateCcw, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  EMPTY_STUDENT_PROFILE,
  SAMPLE_ASSAM_STUDENT_PROFILE,
} from '../data/mockStudents';
import type { EducationLevel, SocialCategory } from '../types/scholarship';
import type {
  DisabilityStatus,
  GenderOption,
  IncomeRangeKey,
  InstitutionType,
  StudentProfile,
} from '../types/student';
import {
  COURSE_STREAMS,
  INCOME_RANGE_OPTIONS,
  INDIAN_STATES,
  STUDY_YEARS,
} from '../utils/formatters';
import { EligibilityProgress } from '../components/eligibility/EligibilityProgress';

const CATEGORIES: Exclude<SocialCategory, 'All Categories'>[] = [
  'General',
  'OBC',
  'SC',
  'ST',
  'EWS',
  'Minority',
];

const GENDERS: GenderOption[] = ['Female', 'Male', 'Other', 'Prefer not to say'];

const DISABILITY_OPTIONS: DisabilityStatus[] = [
  'No',
  'Yes (40% or above benchmark disability)',
];

const EDUCATION_LEVELS: EducationLevel[] = [
  'School',
  'Diploma',
  'Undergraduate',
  'Postgraduate',
  'Doctoral',
];

const INSTITUTION_TYPES: InstitutionType[] = [
  'Government / Public',
  'Government-Aided',
  'Private Recognized',
];

export function EligibilityFinder() {
  const navigate = useNavigate();
  const { studentProfile, saveStudentProfile } = useApp();

  const [step, setStep] = useState(1);
  const [highestVisited, setHighestVisited] = useState(studentProfile ? 4 : 1);
  const [formData, setFormData] = useState<StudentProfile>(
    () => studentProfile ?? EMPTY_STUDENT_PROFILE
  );
  const [incomeInputText, setIncomeInputText] = useState<string>(
    studentProfile?.exactAnnualIncome !== null &&
      studentProfile?.exactAnnualIncome !== undefined
      ? String(studentProfile.exactAnnualIncome)
      : ''
  );
  const [percentageText, setPercentageText] = useState<string>(
    studentProfile?.previousExamPercentage !== null &&
      studentProfile?.previousExamPercentage !== undefined
      ? String(studentProfile.previousExamPercentage)
      : ''
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = <K extends keyof StudentProfile>(
    key: K,
    value: StudentProfile[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!formData.stateOfDomicile) {
        nextErrors.stateOfDomicile = 'Please select your state of domicile.';
      }
      if (!formData.category) {
        nextErrors.category = 'Please choose your social category.';
      }
      if (!formData.gender) {
        nextErrors.gender = 'Please select an option for gender.';
      }
      if (!formData.disabilityStatus) {
        nextErrors.disabilityStatus = 'Please indicate benchmark disability status.';
      }
    }

    if (targetStep === 2) {
      const hasExact =
        incomeInputText.trim() !== '' &&
        !Number.isNaN(Number(incomeInputText)) &&
        Number(incomeInputText) >= 0;
      const hasRange = Boolean(formData.incomeRange);

      if (incomeInputText.trim() !== '' && (!hasExact || Number(incomeInputText) > 50000000)) {
        nextErrors.exactAnnualIncome =
          'Enter a valid non-negative annual family income in INR.';
      } else if (!hasExact && !hasRange) {
        nextErrors.incomeRange =
          'Enter an exact annual income or select an approximate income range.';
      }
    }

    if (targetStep === 3) {
      if (!formData.educationLevel) {
        nextErrors.educationLevel = 'Please select your current education level.';
      }
      if (!formData.courseOrStream) {
        nextErrors.courseOrStream = 'Please select your course or academic stream.';
      }
      if (!formData.currentStudyYear) {
        nextErrors.currentStudyYear = 'Please select your current year of study.';
      }
      if (!formData.institutionType) {
        nextErrors.institutionType = 'Please select your institution type.';
      }
    }

    if (targetStep === 4) {
      if (percentageText.trim() !== '') {
        const val = Number(percentageText);
        if (Number.isNaN(val) || val < 0 || val > 100) {
          nextErrors.previousExamPercentage =
            'Percentage must be between 0 and 100.';
        }
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    const nextStep = Math.min(4, step + 1);
    setStep(nextStep);
    setHighestVisited((prev) => Math.max(prev, nextStep));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finalizeAndMatch = (skipOptional = false) => {
    if (!skipOptional && !validateStep(4)) return;

    const parsedIncome =
      incomeInputText.trim() !== '' && !Number.isNaN(Number(incomeInputText))
        ? Number(incomeInputText)
        : null;
    const parsedPercentage =
      !skipOptional &&
      percentageText.trim() !== '' &&
      !Number.isNaN(Number(percentageText))
        ? Number(percentageText)
        : null;

    const finalProfile: StudentProfile = {
      ...formData,
      exactAnnualIncome: parsedIncome,
      previousExamPercentage: skipOptional ? null : parsedPercentage,
      isFirstYearAdmission: skipOptional ? null : formData.isFirstYearAdmission,
      isHosteller: skipOptional ? null : formData.isHosteller,
      isMinorityCommunity: skipOptional ? null : formData.isMinorityCommunity,
      isSingleGirlChild: skipOptional ? null : formData.isSingleGirlChild,
      parentsOccupationNote: skipOptional ? '' : formData.parentsOccupationNote.trim(),
    };

    saveStudentProfile(finalProfile);
    navigate('/matches');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      handleNext();
    } else {
      finalizeAndMatch(false);
    }
  };

  const loadSampleAssamProfile = () => {
    setFormData(SAMPLE_ASSAM_STUDENT_PROFILE);
    setIncomeInputText(String(SAMPLE_ASSAM_STUDENT_PROFILE.exactAnnualIncome ?? ''));
    setPercentageText(
      String(SAMPLE_ASSAM_STUDENT_PROFILE.previousExamPercentage ?? '')
    );
    setHighestVisited(4);
    setErrors({});
  };

  const clearForm = () => {
    setFormData(EMPTY_STUDENT_PROFILE);
    setIncomeInputText('');
    setPercentageText('');
    setStep(1);
    setHighestVisited(1);
    setErrors({});
  };

  return (
    <div className="bg-slate-50/60 min-h-[calc(100vh-4rem)] py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6">
          <div>
            <p className="text-xs font-semibold text-teal-800">
              Student Eligibility Finder
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-950">
              Find Scholarships Matching Your Profile
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Answer four brief steps to filter Assam and Central government schemes
              against your academic and financial background.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={loadSampleAssamProfile}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
              <span>Fill Demo Profile</span>
            </button>
            <button
              type="button"
              onClick={clearForm}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
              aria-label="Reset eligibility form"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Privacy Note */}
        <div className="mb-6 rounded-lg border border-teal-200/80 bg-teal-50/60 px-4 py-3 flex items-start gap-3 text-xs leading-relaxed text-teal-950">
          <Lock className="h-4 w-4 text-teal-800 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="font-semibold">Privacy first:</strong> We never ask for
            Aadhaar numbers, bank account details, caste certificates, or document
            uploads. Information entered here stays in your browser locally to calculate
            indicative matches.
          </p>
        </div>

        {/* Main Form Card */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <EligibilityProgress
            currentStep={step}
            highestVisitedStep={highestVisited}
            onSelectStep={(target) => {
              setErrors({});
              setStep(target);
            }}
          />

          <form onSubmit={handleFormSubmit} noValidate>
            {/* STEP 1: Basic Information */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Step 1: Basic Information
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Many Indian central and state schemes reserve funding based on state
                    of domicile, social category, gender, or disability support tracks.
                  </p>
                </div>

                {/* State of domicile */}
                <div>
                  <label
                    htmlFor="stateOfDomicile"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    State of Domicile *
                  </label>
                  <select
                    id="stateOfDomicile"
                    value={formData.stateOfDomicile}
                    onChange={(e) => updateField('stateOfDomicile', e.target.value)}
                    aria-invalid={Boolean(errors.stateOfDomicile)}
                    aria-describedby="domicile-help"
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                      errors.stateOfDomicile
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-navy-800 focus:ring-navy-800/15'
                    }`}
                  >
                    <option value="">Select your permanent residence state</option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <p id="domicile-help" className="mt-1.5 text-xs text-slate-500">
                    Why we ask: State directorate scholarships (like Assam state schemes
                    and Ishan Uday NER) require matching state domicile.
                  </p>
                  {errors.stateOfDomicile && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                      {errors.stateOfDomicile}
                    </p>
                  )}
                </div>

                {/* Social Category */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-800 mb-1.5">
                    Category *
                  </legend>
                  <p className="text-xs text-slate-500 mb-2.5">
                    Why we ask: Post-matric SC, ST, OBC, EWS, and Minority welfare
                    schemes verify category eligibility.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {CATEGORIES.map((cat) => {
                      const active = formData.category === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => updateField('category', cat)}
                          aria-pressed={active}
                          className={`rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors text-left ${
                            active
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                  {errors.category && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.category}
                    </p>
                  )}
                </fieldset>

                {/* Gender */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-800 mb-1.5">
                    Gender *
                  </legend>
                  <p className="text-xs text-slate-500 mb-2.5">
                    Why we ask: Dedicated programs such as AICTE Pragati and Assam Nijut
                    Moina are specifically designated for girl students.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {GENDERS.map((g) => {
                      const active = formData.gender === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => updateField('gender', g)}
                          aria-pressed={active}
                          className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                            active
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {g}
                        </button>
                      );
                    })}
                  </div>
                  {errors.gender && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.gender}
                    </p>
                  )}
                </fieldset>

                {/* Disability Status */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-800 mb-1.5">
                    Disability Status *
                  </legend>
                  <p className="text-xs text-slate-500 mb-2.5">
                    Why we ask: Helps include central schemes like AICTE Saksham and
                    DEPwD Top Class Scholarships when applicable.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {DISABILITY_OPTIONS.map((opt) => {
                      const active = formData.disabilityStatus === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => updateField('disabilityStatus', opt)}
                          aria-pressed={active}
                          className={`rounded-lg border px-3.5 py-2.5 text-sm font-medium text-left transition-colors ${
                            active
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {errors.disabilityStatus && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.disabilityStatus}
                    </p>
                  )}
                </fieldset>
              </div>
            )}

            {/* STEP 2: Financial Information */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Step 2: Financial Information
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Need-based and post-matric scholarships enforce annual parental
                    income ceilings (commonly ₹2.5L, ₹4.5L, or ₹8L). Enter an exact
                    amount if known, or pick an approximate bracket below.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="exactAnnualIncome"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Annual Family Income in INR (Optional if you select a range)
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm text-slate-500">
                      ₹
                    </span>
                    <input
                      id="exactAnnualIncome"
                      type="number"
                      min={0}
                      step={1000}
                      value={incomeInputText}
                      onChange={(e) => {
                        setIncomeInputText(e.target.value);
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.exactAnnualIncome;
                          delete next.incomeRange;
                          return next;
                        });
                      }}
                      placeholder="e.g. 220000"
                      className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-8 pr-4 font-mono text-sm text-slate-900 tabular-nums focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">
                    Combined gross annual income of parents/guardians as shown on a
                    standard income certificate.
                  </p>
                  {errors.exactAnnualIncome && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                      {errors.exactAnnualIncome}
                    </p>
                  )}
                </div>

                <fieldset>
                  <legend className="text-sm font-semibold text-slate-800 mb-2">
                    Or Select an Approximate Annual Income Range
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {INCOME_RANGE_OPTIONS.map((opt) => {
                      const active = formData.incomeRange === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => {
                            updateField(
                              'incomeRange',
                              (active ? '' : opt.key) as IncomeRangeKey
                            );
                            if (!active) setIncomeInputText('');
                          }}
                          aria-pressed={active}
                          className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors tabular-nums ${
                            active
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  {errors.incomeRange && (
                    <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                      {errors.incomeRange}
                    </p>
                  )}
                </fieldset>
              </div>
            )}

            {/* STEP 3: Academic Information */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Step 3: Academic Information
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Tell us what you are currently studying so we can match degree
                    levels, technical/professional tracks, and institution eligibility.
                  </p>
                </div>

                {/* Education Level */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-800 mb-2">
                    Current Education Level *
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {EDUCATION_LEVELS.map((lvl) => {
                      const active = formData.educationLevel === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => updateField('educationLevel', lvl)}
                          aria-pressed={active}
                          className={`rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                            active
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {lvl}
                        </button>
                      );
                    })}
                  </div>
                  {errors.educationLevel && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.educationLevel}
                    </p>
                  )}
                </fieldset>

                {/* Course or Stream */}
                <div>
                  <label
                    htmlFor="courseOrStream"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Course or Academic Stream *
                  </label>
                  <select
                    id="courseOrStream"
                    value={formData.courseOrStream}
                    onChange={(e) => updateField('courseOrStream', e.target.value)}
                    aria-invalid={Boolean(errors.courseOrStream)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                      errors.courseOrStream
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-navy-800 focus:ring-navy-800/15'
                    }`}
                  >
                    <option value="">Select your course or stream</option>
                    {COURSE_STREAMS.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                  {errors.courseOrStream && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                      {errors.courseOrStream}
                    </p>
                  )}
                </div>

                {/* Current Study Year & Institution Type */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="currentStudyYear"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Current Year of Study *
                    </label>
                    <select
                      id="currentStudyYear"
                      value={formData.currentStudyYear}
                      onChange={(e) => updateField('currentStudyYear', e.target.value)}
                      aria-invalid={Boolean(errors.currentStudyYear)}
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                        errors.currentStudyYear
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-navy-800 focus:ring-navy-800/15'
                      }`}
                    >
                      <option value="">Select year</option>
                      {STUDY_YEARS.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                    {errors.currentStudyYear && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                        {errors.currentStudyYear}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="institutionType"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Institution Type *
                    </label>
                    <select
                      id="institutionType"
                      value={formData.institutionType}
                      onChange={(e) =>
                        updateField(
                          'institutionType',
                          e.target.value as InstitutionType | ''
                        )
                      }
                      aria-invalid={Boolean(errors.institutionType)}
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                        errors.institutionType
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-navy-800 focus:ring-navy-800/15'
                      }`}
                    >
                      <option value="">Select institution type</option>
                      {INSTITUTION_TYPES.map((inst) => (
                        <option key={inst} value={inst}>
                          {inst}
                        </option>
                      ))}
                    </select>
                    {errors.institutionType && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                        {errors.institutionType}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: Additional Information (Optional) */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Step 4: Additional Information (Optional)
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      These optional details refine merit cutoffs and special-track
                      schemes. You can skip this step and view matches immediately.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => finalizeAndMatch(true)}
                    className="text-xs font-semibold text-teal-800 hover:text-teal-900 hover:underline whitespace-nowrap shrink-0 self-start"
                  >
                    Skip optional questions →
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="previousExamPercentage"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Previous Qualifying Exam Percentage (%)
                  </label>
                  <input
                    id="previousExamPercentage"
                    type="number"
                    min={0}
                    max={100}
                    step={0.1}
                    value={percentageText}
                    onChange={(e) => {
                      setPercentageText(e.target.value);
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.previousExamPercentage;
                        return next;
                      });
                    }}
                    placeholder="e.g. 82.5"
                    className="w-full sm:max-w-xs rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Used to provide indicative feedback on merit-based cutoffs.
                  </p>
                  {errors.previousExamPercentage && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                      {errors.previousExamPercentage}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Minority Community */}
                  <div className="rounded-lg border border-slate-200 p-4">
                    <p className="text-sm font-semibold text-slate-800">
                      Notified Minority Community?
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Checks Ministry of Minority Affairs schemes alongside your primary
                      category.
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      {[
                        { label: 'Yes', val: true },
                        { label: 'No', val: false },
                      ].map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            updateField(
                              'isMinorityCommunity',
                              formData.isMinorityCommunity === opt.val ? null : opt.val
                            )
                          }
                          aria-pressed={formData.isMinorityCommunity === opt.val}
                          className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                            formData.isMinorityCommunity === opt.val
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Single Girl Child */}
                  <div className="rounded-lg border border-slate-200 p-4">
                    <p className="text-sm font-semibold text-slate-800">
                      Single Girl Child in Family?
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Relevant for UGC Postgraduate Single Girl Child fellowships.
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      {[
                        { label: 'Yes', val: true },
                        { label: 'No', val: false },
                      ].map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            updateField(
                              'isSingleGirlChild',
                              formData.isSingleGirlChild === opt.val ? null : opt.val
                            )
                          }
                          aria-pressed={formData.isSingleGirlChild === opt.val}
                          className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                            formData.isSingleGirlChild === opt.val
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Hosteller */}
                  <div className="rounded-lg border border-slate-200 p-4">
                    <p className="text-sm font-semibold text-slate-800">
                      Residing in Institutional Hostel?
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Hostellers often receive different post-matric maintenance rates.
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      {[
                        { label: 'Hosteller', val: true },
                        { label: 'Day Scholar', val: false },
                      ].map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            updateField(
                              'isHosteller',
                              formData.isHosteller === opt.val ? null : opt.val
                            )
                          }
                          aria-pressed={formData.isHosteller === opt.val}
                          className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                            formData.isHosteller === opt.val
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* First-year admission */}
                  <div className="rounded-lg border border-slate-200 p-4">
                    <p className="text-sm font-semibold text-slate-800">
                      Fresh 1st-Year Admission This Cycle?
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Helps flag fresh-entry schemes like Ishan Uday or AICTE Pragati.
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      {[
                        { label: 'Yes', val: true },
                        { label: 'No / Renewal', val: false },
                      ].map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            updateField(
                              'isFirstYearAdmission',
                              formData.isFirstYearAdmission === opt.val ? null : opt.val
                            )
                          }
                          aria-pressed={formData.isFirstYearAdmission === opt.val}
                          className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                            formData.isFirstYearAdmission === opt.val
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-8 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-slate-200 pt-6">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="text-xs text-slate-500">
                  Required fields are marked with *
                </span>
              )}

              <div className="flex items-center gap-3">
                {step === 4 && (
                  <button
                    type="button"
                    onClick={() => finalizeAndMatch(true)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    Skip &amp; Match
                  </button>
                )}

                <button
                  type="submit"
                  className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 whitespace-nowrap"
                >
                  <span>
                    {step < 4 ? 'Continue' : 'Find Matching Scholarships'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
