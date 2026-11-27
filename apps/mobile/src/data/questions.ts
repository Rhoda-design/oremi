import type { Key } from '@/i18n';

export const QUESTIONS: { id: string; key: Key }[] = [
  { id: 'pregnantOrBreastfeeding', key: 'q.pregnantOrBreastfeeding' },
  { id: 'recentChildbirth', key: 'q.recentChildbirth' },
  { id: 'highBloodPressure', key: 'q.highBloodPressure' },
  { id: 'migraineAura', key: 'q.migraineAura' },
  { id: 'smokerOver35', key: 'q.smokerOver35' },
  { id: 'bloodClots', key: 'q.bloodClots' },
  { id: 'liverProblems', key: 'q.liverProblems' },
  { id: 'breastCancer', key: 'q.breastCancer' },
  { id: 'diabetesComplications', key: 'q.diabetesComplications' },
  { id: 'fibroids', key: 'q.fibroids' },
  { id: 'medicines', key: 'q.medicines' },
];

export const PRIORITIES: { id: string; key: Key }[] = [
  { id: 'frequency', key: 'priority.frequency' },
  { id: 'hormones', key: 'priority.hormones' },
  { id: 'periods', key: 'priority.periods' },
  { id: 'privacy', key: 'priority.privacy' },
  { id: 'pregnancy', key: 'priority.pregnancy' },
  { id: 'access', key: 'priority.access' },
];

export const SYMPTOMS: { id: string; key: Key }[] = [
  { id: 'heavyBleeding', key: 'symptom.heavyBleeding' },
  { id: 'chestPain', key: 'symptom.chestPain' },
  { id: 'severeHeadache', key: 'symptom.severeHeadache' },
  { id: 'spotting', key: 'symptom.spotting' },
  { id: 'nausea', key: 'symptom.nausea' },
  { id: 'mood', key: 'symptom.mood' },
  { id: 'weight', key: 'symptom.weight' },
  { id: 'noPeriod', key: 'symptom.noPeriod' },
];

export const SEVERITIES: { id: string; key: Key }[] = [
  { id: 'mild', key: 'severity.mild' },
  { id: 'moderate', key: 'severity.moderate' },
  { id: 'severe', key: 'severity.severe' },
];

export const SCHEDULES: { id: string; key: Key }[] = [
  { id: 'day', key: 'reminders.day' },
  { id: 'month', key: 'reminders.month' },
  { id: 'quarter', key: 'reminders.quarter' },
];

export const TOPICS: { id: string; key: Key }[] = [
  { id: 'ec', key: 'doctor.topic.ec' },
  { id: 'side', key: 'doctor.topic.side' },
  { id: 'choose', key: 'doctor.topic.choose' },
  { id: 'other', key: 'doctor.topic.other' },
];
