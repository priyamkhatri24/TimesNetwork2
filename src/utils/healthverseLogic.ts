import type { VoiceCategory, VoiceEntry } from '../data/healthverseData';

export type RegistrationTrack = 'delegate' | 'nomination' | 'partner';

export interface RegistrationFormValues {
  fullName: string;
  email: string;
  organization: string;
  role: string;
  track: RegistrationTrack;
  awardCategory: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof RegistrationFormValues, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function filterVoices(entries: VoiceEntry[], category: VoiceCategory): VoiceEntry[] {
  if (category === 'all') {
    return entries;
  }
  return entries.filter((entry) => entry.category === category);
}

export function getNextMilestoneIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((currentIndex + delta) % total + total) % total;
}

export function validateRegistrationForm(values: RegistrationFormValues): ValidationResult {
  const errors: Partial<Record<keyof RegistrationFormValues, string>> = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (!values.organization.trim()) {
    errors.organization = 'Please specify your institution or organization.';
  }

  if (values.track === 'nomination' && !values.awardCategory.trim()) {
    errors.awardCategory = 'Please choose an award category for nomination.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatSubmissionReference(track: RegistrationTrack, sequence: number): string {
  const prefixMap: Record<RegistrationTrack, string> = {
    delegate: 'DEL',
    nomination: 'NOM',
    partner: 'PRT',
  };
  const safeSeq = Math.max(1, Math.floor(sequence));
  return `HV26-${prefixMap[track]}-${String(safeSeq).padStart(3, '0')}`;
}
