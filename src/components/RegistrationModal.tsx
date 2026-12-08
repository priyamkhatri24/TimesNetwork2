import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AWARD_CATEGORIES,
  LOGO_ASSETS,
  SPECIAL_JURY_HONORS,
} from '../data/healthverseData';
import {
  formatSubmissionReference,
  validateRegistrationForm,
  type RegistrationFormValues,
  type RegistrationTrack,
} from '../utils/healthverseLogic';

interface RegistrationModalProps {
  open: boolean;
  initialTrack?: RegistrationTrack;
  initialCategory?: string;
  onClose: () => void;
}

const ALL_AWARDS = [...AWARD_CATEGORIES, ...SPECIAL_JURY_HONORS];

const TRACK_OPTIONS: { id: RegistrationTrack; label: string }[] = [
  { id: 'delegate', label: 'Delegate Pass' },
  { id: 'nomination', label: 'Awards Nomination' },
  { id: 'partner', label: 'Partnership' },
];

export function RegistrationModal({
  open,
  initialTrack = 'delegate',
  initialCategory = '',
  onClose,
}: RegistrationModalProps) {
  const [values, setValues] = useState<RegistrationFormValues>({
    fullName: '',
    email: '',
    organization: '',
    role: '',
    track: initialTrack,
    awardCategory: initialCategory,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationFormValues, string>>>({});
  const [submissionCount, setSubmissionCount] = useState(0);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setValues((prev) => ({
        ...prev,
        track: initialTrack,
        awardCategory: initialCategory || prev.awardCategory,
      }));
      setErrors({});
      setSubmittedRef(null);
    }
  }, [open, initialTrack, initialCategory]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateRegistrationForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const nextSeq = submissionCount + 1;
    setSubmissionCount(nextSeq);
    setErrors({});
    setSubmittedRef(formatSubmissionReference(values.track, nextSeq));
  };

  const resetForAnother = () => {
    setValues({
      fullName: '',
      email: '',
      organization: '',
      role: '',
      track: 'delegate',
      awardCategory: '',
    });
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="registration-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D1326]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-sm border border-[#223F99]/15 bg-[#F8F9FC] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#223F99]/12 bg-[#223F99] px-6 py-5 text-white">
              <div className="flex items-center gap-4">
                <img
                  src={LOGO_ASSETS.white}
                  alt="Times Network Healthverse"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
                <span aria-hidden="true" className="h-6 w-px bg-white/20" />
                <div>
                  <h2 id="registration-modal-title" className="text-sm font-semibold text-white">
                    New Delhi · 2026
                  </h2>
                  <p className="text-xs text-white/70">Summit & Awards Registry</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close registration modal"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedRef ? (
              <div className="p-8" data-testid="registration-confirmation">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#EB661C] text-white">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-editorial text-2xl font-semibold text-[#0D1326]">
                  Submission Recorded
                </h3>
                <p className="mt-2 text-sm text-[#0D1326]/75">
                  Thank you, <span className="font-semibold text-[#0D1326]">{values.fullName}</span>.
                  Your {TRACK_OPTIONS.find((t) => t.id === values.track)?.label.toLowerCase()} request
                  for <span className="font-semibold text-[#223F99]">{values.organization}</span> has
                  been logged with the Times Influence Summit Secretariat.
                </p>

                <div className="mt-6 flex items-center justify-between border-y border-[#223F99]/12 py-4 font-mono text-xs">
                  <span className="text-[#0D1326]/60">Reference ID</span>
                  <span className="font-semibold text-[#223F99] tabular-nums">{submittedRef}</span>
                </div>

                <div className="mt-6 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetForAnother}
                    className="cursor-pointer rounded-sm border border-[#223F99]/20 px-4 py-2 text-xs font-semibold text-[#223F99] transition-colors hover:border-[#223F99]"
                  >
                    Submit Another
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-sm bg-[#223F99] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#EB661C]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8">
                {/* Track Segmented Selector */}
                <div>
                  <span className="block text-xs font-semibold text-[#0D1326]/75">
                    Participation Track
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-1 rounded-sm border border-[#223F99]/15 bg-white p-1">
                    {TRACK_OPTIONS.map((option) => {
                      const active = values.track === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            setValues((prev) => ({
                              ...prev,
                              track: option.id,
                            }))
                          }
                          className={`whitespace-nowrap cursor-pointer rounded-sm px-3 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#223F99] text-white'
                              : 'text-[#0D1326]/70 hover:text-[#223F99]'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hv-full-name"
                      className="block text-xs font-semibold text-[#0D1326]"
                    >
                      Full Name
                    </label>
                    <input
                      id="hv-full-name"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => setValues((prev) => ({ ...prev, fullName: e.target.value }))}
                      placeholder="Dr. Ananya Rao"
                      aria-invalid={Boolean(errors.fullName)}
                      className="mt-1.5 w-full rounded-sm border border-[#223F99]/20 bg-white px-3.5 py-2.5 text-sm text-[#0D1326] placeholder:text-[#0D1326]/35 focus:border-[#EB661C] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#EB661C]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hv-email"
                      className="block text-xs font-semibold text-[#0D1326]"
                    >
                      Work Email
                    </label>
                    <input
                      id="hv-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="name@institution.in"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 w-full rounded-sm border border-[#223F99]/20 bg-white px-3.5 py-2.5 text-sm text-[#0D1326] placeholder:text-[#0D1326]/35 focus:border-[#EB661C] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#EB661C]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hv-organization"
                      className="block text-xs font-semibold text-[#0D1326]"
                    >
                      Institution / Organization
                    </label>
                    <input
                      id="hv-organization"
                      type="text"
                      value={values.organization}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, organization: e.target.value }))
                      }
                      placeholder="Hospital, Ministry, or Enterprise"
                      aria-invalid={Boolean(errors.organization)}
                      className="mt-1.5 w-full rounded-sm border border-[#223F99]/20 bg-white px-3.5 py-2.5 text-sm text-[#0D1326] placeholder:text-[#0D1326]/35 focus:border-[#EB661C] focus:outline-none"
                    />
                    {errors.organization && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#EB661C]">
                        {errors.organization}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hv-role"
                      className="block text-xs font-semibold text-[#0D1326]"
                    >
                      Designation
                    </label>
                    <input
                      id="hv-role"
                      type="text"
                      value={values.role}
                      onChange={(e) => setValues((prev) => ({ ...prev, role: e.target.value }))}
                      placeholder="Director, Clinician, Policy Lead"
                      className="mt-1.5 w-full rounded-sm border border-[#223F99]/20 bg-white px-3.5 py-2.5 text-sm text-[#0D1326] placeholder:text-[#0D1326]/35 focus:border-[#EB661C] focus:outline-none"
                    />
                  </div>
                </div>

                {values.track === 'nomination' && (
                  <div className="mt-4">
                    <label
                      htmlFor="hv-award-category"
                      className="block text-xs font-semibold text-[#0D1326]"
                    >
                      Award Category (Process Partner EY)
                    </label>
                    <select
                      id="hv-award-category"
                      value={values.awardCategory}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, awardCategory: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.awardCategory)}
                      className="mt-1.5 w-full rounded-sm border border-[#223F99]/20 bg-white px-3.5 py-2.5 text-sm text-[#0D1326] focus:border-[#EB661C] focus:outline-none"
                    >
                      <option value="">Select category…</option>
                      {ALL_AWARDS.map((award) => (
                        <option key={award.id} value={award.title}>
                          {award.number} · {award.title}
                        </option>
                      ))}
                    </select>
                    {errors.awardCategory && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#EB661C]">
                        {errors.awardCategory}
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-7 flex items-center justify-end gap-3 border-t border-[#223F99]/10 pt-5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-sm px-4 py-2.5 text-xs font-semibold text-[#0D1326]/70 transition-colors hover:text-[#0D1326]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-sm bg-[#EB661C] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#d85912] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#223F99]"
                  >
                    Submit Registration
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
