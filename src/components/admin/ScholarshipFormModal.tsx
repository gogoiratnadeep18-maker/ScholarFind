import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type {
  ApplicationStatus,
  EducationLevel,
  Scholarship,
  ScholarshipCategoryTag,
  ScholarshipType,
  SocialCategory,
} from '../../types/scholarship';

interface ScholarshipFormModalProps {
  isOpen: boolean;
  initialScholarship: Scholarship | null;
  onClose: () => void;
  onSave: (scholarship: Scholarship) => void;
}

const ALL_EDUCATION_LEVELS: EducationLevel[] = [
  'School',
  'Diploma',
  'Undergraduate',
  'Postgraduate',
  'Doctoral',
];

const ALL_CATEGORIES: SocialCategory[] = [
  'All Categories',
  'General',
  'SC',
  'ST',
  'OBC',
  'EWS',
  'Minority',
];

const ALL_TAGS: ScholarshipCategoryTag[] = [
  'Merit-based',
  'Need-based',
  'SC/ST/OBC',
  'Minority',
  "Girls' scholarships",
  'Technical education',
  'State scholarships',
  'Disability scholarships',
];

export function ScholarshipFormModal({
  isOpen,
  initialScholarship,
  onClose,
  onSave,
}: ScholarshipFormModalProps) {
  const [name, setName] = useState('');
  const [provider, setProvider] = useState('');
  const [providerLevel, setProviderLevel] =
    useState<Scholarship['providerLevel']>('Assam State Government');
  const [description, setDescription] = useState('');
  const [academicYear, setAcademicYear] = useState('2026–27 (Demo)');
  const [amountOrBenefits, setAmountOrBenefits] = useState('');
  const [estimatedAnnualValueInr, setEstimatedAnnualValueInr] = useState('20000');
  const [applicationStartDate, setApplicationStartDate] = useState('2026-10-01');
  const [applicationDeadline, setApplicationDeadline] = useState('2027-01-31');
  const [applicationStatus, setApplicationStatus] =
    useState<ApplicationStatus>('Open');
  const [statesInput, setStatesInput] = useState('Assam');
  const [selectedCategories, setSelectedCategories] = useState<SocialCategory[]>([
    'All Categories',
  ]);
  const [selectedLevels, setSelectedLevels] = useState<EducationLevel[]>([
    'Undergraduate',
  ]);
  const [scholarshipType, setScholarshipType] =
    useState<ScholarshipType>('Merit-based');
  const [selectedTags, setSelectedTags] = useState<ScholarshipCategoryTag[]>([
    'Merit-based',
    'State scholarships',
  ]);
  const [maxIncomeInput, setMaxIncomeInput] = useState('250000');
  const [academicRequirements, setAcademicRequirements] = useState('');
  const [officialSourceUrl, setOfficialSourceUrl] = useState(
    'https://demo.scholarfind.example/sources/new-scheme'
  );
  const [officialApplicationUrl, setOfficialApplicationUrl] = useState(
    'https://demo.scholarfind.example/apply/new-scheme'
  );
  const [published, setPublished] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (initialScholarship) {
      setName(initialScholarship.name);
      setProvider(initialScholarship.provider);
      setProviderLevel(initialScholarship.providerLevel);
      setDescription(initialScholarship.description);
      setAcademicYear(initialScholarship.academicYear);
      setAmountOrBenefits(initialScholarship.amountOrBenefits);
      setEstimatedAnnualValueInr(String(initialScholarship.estimatedAnnualValueInr));
      setApplicationStartDate(initialScholarship.applicationStartDate);
      setApplicationDeadline(initialScholarship.applicationDeadline);
      setApplicationStatus(initialScholarship.applicationStatus);
      setStatesInput(initialScholarship.eligibleStates.join(', '));
      setSelectedCategories(initialScholarship.eligibleCategories);
      setSelectedLevels(initialScholarship.educationLevels);
      setScholarshipType(initialScholarship.scholarshipType);
      setSelectedTags(initialScholarship.categoryTags);
      setMaxIncomeInput(
        initialScholarship.maxIncome !== null
          ? String(initialScholarship.maxIncome)
          : ''
      );
      setAcademicRequirements(initialScholarship.academicRequirements);
      setOfficialSourceUrl(initialScholarship.officialSourceUrl);
      setOfficialApplicationUrl(initialScholarship.officialApplicationUrl);
      setPublished(initialScholarship.published);
    } else {
      setName('');
      setProvider('');
      setProviderLevel('Assam State Government');
      setDescription('');
      setAcademicYear('2026–27 (Demo)');
      setAmountOrBenefits('');
      setEstimatedAnnualValueInr('25000');
      setApplicationStartDate('2026-10-01');
      setApplicationDeadline('2027-01-31');
      setApplicationStatus('Open');
      setStatesInput('Assam');
      setSelectedCategories(['All Categories']);
      setSelectedLevels(['Undergraduate']);
      setScholarshipType('Merit-based');
      setSelectedTags(['Merit-based', 'State scholarships']);
      setMaxIncomeInput('250000');
      setAcademicRequirements('');
      setOfficialSourceUrl('https://demo.scholarfind.example/sources/custom-demo');
      setOfficialApplicationUrl('https://demo.scholarfind.example/apply/custom-demo');
      setPublished(true);
    }
  }, [isOpen, initialScholarship]);

  if (!isOpen) return null;

  const toggleCategory = (cat: SocialCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleLevel = (lvl: EducationLevel) => {
    setSelectedLevels((prev) =>
      prev.includes(lvl) ? prev.filter((l) => l !== lvl) : [...prev, lvl]
    );
  };

  const toggleTag = (tag: ScholarshipCategoryTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !provider.trim() || !amountOrBenefits.trim()) {
      setError('Please enter scholarship name, provider, and benefits.');
      return;
    }
    if (selectedLevels.length === 0) {
      setError('Select at least one education level.');
      return;
    }
    if (selectedCategories.length === 0) {
      setError('Select at least one eligible social category.');
      return;
    }

    const states = statesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedMaxIncome = maxIncomeInput.trim()
      ? Number(maxIncomeInput.trim())
      : null;

    const today = new Date().toISOString().slice(0, 10);

    const nextRecord: Scholarship = {
      id:
        initialScholarship?.id ??
        `custom-${name
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .slice(0, 32)}-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      provider: provider.trim(),
      providerLevel,
      description:
        description.trim() ||
        'Demo scholarship record created in local admin state.',
      academicYear: academicYear.trim() || '2026–27 (Demo)',
      amountOrBenefits: amountOrBenefits.trim(),
      estimatedAnnualValueInr: Number(estimatedAnnualValueInr) || 0,
      applicationStartDate,
      applicationDeadline,
      applicationStatus,
      eligibleStates: states.length > 0 ? states : ['All India'],
      eligibleCategories: selectedCategories,
      educationLevels: selectedLevels,
      scholarshipType,
      categoryTags: selectedTags.length > 0 ? selectedTags : ['Merit-based'],
      eligibleCourses: initialScholarship?.eligibleCourses ?? ['All Courses'],
      minIncome: parsedMaxIncome !== null ? 0 : null,
      maxIncome: parsedMaxIncome,
      eligibleStudyYears: initialScholarship?.eligibleStudyYears ?? [
        '1st Year',
        '2nd Year',
        '3rd Year',
        '4th Year',
      ],
      genderEligibility: initialScholarship?.genderEligibility ?? 'All',
      disabilityRequired: initialScholarship?.disabilityRequired ?? false,
      institutionTypes: initialScholarship?.institutionTypes ?? ['Any Recognized'],
      academicRequirements:
        academicRequirements.trim() ||
        'Regular full-time enrollment at a recognized institution (Demo criterion).',
      otherEligibilityConditions: initialScholarship?.otherEligibilityConditions ?? [
        'Verify exact eligibility criteria on the official scholarship portal.',
      ],
      requiredDocuments: initialScholarship?.requiredDocuments ?? [
        'Identity & Residence Proof',
        'Previous Academic Marksheet',
        'Annual Family Income Certificate (if applicable)',
      ],
      officialSourceUrl:
        officialSourceUrl.trim() || 'https://demo.scholarfind.example/sources/demo',
      officialApplicationUrl:
        officialApplicationUrl.trim() || 'https://demo.scholarfind.example/apply/demo',
      demoDataNotice:
        'Demo record — created or edited locally in admin prototype.',
      lastVerifiedDate: today,
      verificationStatus: 'Verified (Demo)',
      published,
      featured: initialScholarship?.featured ?? false,
    };

    onSave(nextRecord);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scholarship-modal-title"
    >
      <div className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white shadow-xl my-8">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 id="scholarship-modal-title" className="text-base font-bold text-slate-900">
            {initialScholarship ? 'Edit Scholarship Record' : 'Add New Scholarship (Demo)'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[75vh] overflow-y-auto px-6 py-5 space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="admin-name" className="block text-xs font-semibold text-slate-700 mb-1">
                Scholarship Name *
              </label>
              <input
                id="admin-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Assam Merit Engineering Grant — Demo Record"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
              />
            </div>

            <div>
              <label htmlFor="admin-provider" className="block text-xs font-semibold text-slate-700 mb-1">
                Provider Organization *
              </label>
              <input
                id="admin-provider"
                type="text"
                required
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                placeholder="Directorate of Higher Education, Assam"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
              />
            </div>

            <div>
              <label htmlFor="admin-provider-level" className="block text-xs font-semibold text-slate-700 mb-1">
                Provider Level
              </label>
              <select
                id="admin-provider-level"
                value={providerLevel}
                onChange={(e) =>
                  setProviderLevel(e.target.value as Scholarship['providerLevel'])
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white focus:border-navy-800 focus:outline-none"
              >
                <option value="Assam State Government">Assam State Government</option>
                <option value="Central Government">Central Government</option>
                <option value="AICTE / Statutory Body">AICTE / Statutory Body</option>
                <option value="State Government">State Government</option>
                <option value="Public Trust (Demo)">Public Trust (Demo)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="admin-description" className="block text-xs font-semibold text-slate-700 mb-1">
                Summary Description
              </label>
              <textarea
                id="admin-description"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief overview of scholarship purpose and coverage..."
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-navy-800 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-benefits" className="block text-xs font-semibold text-slate-700 mb-1">
                Amount or Benefits *
              </label>
              <input
                id="admin-benefits"
                type="text"
                required
                value={amountOrBenefits}
                onChange={(e) => setAmountOrBenefits(e.target.value)}
                placeholder="₹25,000/year tuition grant (Demo)"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-navy-800 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-value" className="block text-xs font-semibold text-slate-700 mb-1">
                Estimated Annual Value (INR)
              </label>
              <input
                id="admin-value"
                type="number"
                min={0}
                value={estimatedAnnualValueInr}
                onChange={(e) => setEstimatedAnnualValueInr(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-mono tabular-nums focus:border-navy-800 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-status" className="block text-xs font-semibold text-slate-700 mb-1">
                Application Status
              </label>
              <select
                id="admin-status"
                value={applicationStatus}
                onChange={(e) =>
                  setApplicationStatus(e.target.value as ApplicationStatus)
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white focus:border-navy-800 focus:outline-none"
              >
                <option value="Open">Open</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            <div>
              <label htmlFor="admin-type" className="block text-xs font-semibold text-slate-700 mb-1">
                Scholarship Type
              </label>
              <select
                id="admin-type"
                value={scholarshipType}
                onChange={(e) =>
                  setScholarshipType(e.target.value as ScholarshipType)
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white focus:border-navy-800 focus:outline-none"
              >
                <option value="Merit-based">Merit-based</option>
                <option value="Need-based">Need-based</option>
                <option value="Category-based">Category-based</option>
                <option value="Course-specific">Course-specific</option>
              </select>
            </div>

            <div>
              <label htmlFor="admin-start-date" className="block text-xs font-semibold text-slate-700 mb-1">
                Opening Date
              </label>
              <input
                id="admin-start-date"
                type="date"
                value={applicationStartDate}
                onChange={(e) => setApplicationStartDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-mono focus:border-navy-800 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-deadline" className="block text-xs font-semibold text-slate-700 mb-1">
                Application Deadline
              </label>
              <input
                id="admin-deadline"
                type="date"
                value={applicationDeadline}
                onChange={(e) => setApplicationDeadline(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-mono focus:border-navy-800 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-states" className="block text-xs font-semibold text-slate-700 mb-1">
                Eligible States (comma-separated)
              </label>
              <input
                id="admin-states"
                type="text"
                value={statesInput}
                onChange={(e) => setStatesInput(e.target.value)}
                placeholder="Assam or All India"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-navy-800 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-income" className="block text-xs font-semibold text-slate-700 mb-1">
                Max Annual Income (INR, blank = none)
              </label>
              <input
                id="admin-income"
                type="number"
                min={0}
                value={maxIncomeInput}
                onChange={(e) => setMaxIncomeInput(e.target.value)}
                placeholder="e.g. 250000"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-mono tabular-nums focus:border-navy-800 focus:outline-none"
              />
            </div>
          </div>

          {/* Education Levels */}
          <fieldset>
            <legend className="text-xs font-semibold text-slate-700 mb-2">
              Education Levels *
            </legend>
            <div className="flex flex-wrap gap-2">
              {ALL_EDUCATION_LEVELS.map((lvl) => {
                const checked = selectedLevels.includes(lvl);
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => toggleLevel(lvl)}
                    aria-pressed={checked}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      checked
                        ? 'border-navy-900 bg-navy-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Categories */}
          <fieldset>
            <legend className="text-xs font-semibold text-slate-700 mb-2">
              Eligible Categories *
            </legend>
            <div className="flex flex-wrap gap-2">
              {ALL_CATEGORIES.map((cat) => {
                const checked = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    aria-pressed={checked}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      checked
                        ? 'border-teal-700 bg-teal-700 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Discovery Tags */}
          <fieldset>
            <legend className="text-xs font-semibold text-slate-700 mb-2">
              Category Collections
            </legend>
            <div className="flex flex-wrap gap-2">
              {ALL_TAGS.map((tag) => {
                const checked = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    aria-pressed={checked}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      checked
                        ? 'border-slate-800 bg-slate-800 text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="admin-academic-req" className="block text-xs font-semibold text-slate-700 mb-1">
              Academic Requirements
            </label>
            <input
              id="admin-academic-req"
              type="text"
              value={academicRequirements}
              onChange={(e) => setAcademicRequirements(e.target.value)}
              placeholder="Minimum qualifying percentage or admission conditions..."
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-navy-800 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="admin-source-url" className="block text-xs font-semibold text-slate-700 mb-1">
                Official Source URL (Demo Link)
              </label>
              <input
                id="admin-source-url"
                type="url"
                value={officialSourceUrl}
                onChange={(e) => setOfficialSourceUrl(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-mono focus:border-navy-800 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="admin-apply-url" className="block text-xs font-semibold text-slate-700 mb-1">
                Official Application URL (Demo Link)
              </label>
              <input
                id="admin-apply-url"
                type="url"
                value={officialApplicationUrl}
                onChange={(e) => setOfficialApplicationUrl(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-mono focus:border-navy-800 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <input
              id="admin-published"
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-800"
            />
            <label htmlFor="admin-published" className="text-sm text-slate-700">
              Publish immediately to public scholarship directory
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-navy-900 px-5 py-2 text-sm font-semibold text-white hover:bg-navy-800"
            >
              {initialScholarship ? 'Save Changes' : 'Create Scholarship'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
