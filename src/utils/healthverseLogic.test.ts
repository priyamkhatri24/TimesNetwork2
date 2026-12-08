import test from 'node:test';
import assert from 'node:assert/strict';
import { VOICES_ENTRIES, AWARD_CATEGORIES, IMPACT_MILESTONES } from '../data/healthverseData';
import {
  filterVoices,
  getNextMilestoneIndex,
  validateRegistrationForm,
  formatSubmissionReference,
} from './healthverseLogic';

test('filterVoices returns all entries for all and filters accurately by category', () => {
  assert.equal(filterVoices(VOICES_ENTRIES, 'all').length, VOICES_ENTRIES.length);

  const jury = filterVoices(VOICES_ENTRIES, 'jury');
  assert.equal(jury.length, 6);
  assert.ok(jury.every((entry) => entry.category === 'jury'));

  const policy = filterVoices(VOICES_ENTRIES, 'policy');
  assert.ok(policy.some((entry) => entry.name.includes('Nadda')));
  assert.ok(policy.every((entry) => entry.category === 'policy'));
});

test('getNextMilestoneIndex wraps forward and backward safely', () => {
  const total = IMPACT_MILESTONES.length;
  assert.equal(getNextMilestoneIndex(0, -1, total), total - 1);
  assert.equal(getNextMilestoneIndex(total - 1, 1, total), 0);
  assert.equal(getNextMilestoneIndex(2, 1, total), 3);
  assert.equal(getNextMilestoneIndex(0, 1, 0), 0);
});

test('validateRegistrationForm rejects empty or invalid inputs and enforces award category for nominations', () => {
  const emptyResult = validateRegistrationForm({
    fullName: '',
    email: 'invalid-email',
    organization: '',
    role: '',
    track: 'nomination',
    awardCategory: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.organization);
  assert.ok(emptyResult.errors.awardCategory);

  const validDelegate = validateRegistrationForm({
    fullName: 'Dr. Ananya Rao',
    email: 'ananya.rao@aiims.edu',
    organization: 'AIIMS New Delhi',
    role: 'Senior Cardiologist',
    track: 'delegate',
    awardCategory: '',
  });
  assert.equal(validDelegate.valid, true);
  assert.deepEqual(validDelegate.errors, {});

  const validNomination = validateRegistrationForm({
    fullName: 'Vikram Mehta',
    email: 'vikram@healthorg.in',
    organization: 'Bharat Health Initiative',
    role: 'Director',
    track: 'nomination',
    awardCategory: AWARD_CATEGORIES[0].title,
  });
  assert.equal(validNomination.valid, true);
});

test('formatSubmissionReference formats deterministic Healthverse 2026 codes', () => {
  assert.equal(formatSubmissionReference('delegate', 1), 'HV26-DEL-001');
  assert.equal(formatSubmissionReference('nomination', 14), 'HV26-NOM-014');
  assert.equal(formatSubmissionReference('partner', 0), 'HV26-PRT-001');
});
