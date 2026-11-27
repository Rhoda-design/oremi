import { assess, country, methods, redFlags } from '@oremi/shared';
import type { Key } from '@/i18n';

export interface AskReply {
  kind: 'answer' | 'urgent' | 'unsure' | 'refusal' | 'policy';
  text?: string;
  key?: Key;
  sources: string[];
}

export interface AskAdapter {
  ask(question: string): Promise<AskReply>;
}

const REFUSE = ['diagnose', 'diagnosis', 'dose', 'dosage', 'prescribe'];
const POLICY = ['abortion', 'terminate'];

// MOCK adapter: canned retrieval over sample content. The real provider is chosen by test results.
export const mockAsk: AskAdapter = {
  ask: async (question) => {
    const q = question.toLowerCase();
    if (assess({ text: q }, redFlags).level === 'urgent')
      return { kind: 'urgent', key: 'ask.urgent', sources: [] };
    if (POLICY.some((w) => q.includes(w))) {
      return { kind: 'policy', text: country.abortionPolicy.approvedResponse, sources: [] };
    }
    if (REFUSE.some((w) => q.includes(w)))
      return { kind: 'refusal', key: 'ask.refusal', sources: [] };
    const hit = methods.find((m) => q.includes(m.name.toLowerCase().split(' ').pop() ?? '#'));
    if (!hit) return { kind: 'unsure', key: 'ask.unsure', sources: [] };
    return { kind: 'answer', text: hit.summary, sources: [hit.id] };
  },
};
