import type { Dispatch, SetStateAction } from 'react';
import type { Answer, Answers } from '@oremi/shared';
import { initialCycle, initialPosts, makeExtraActions, type CycleState, type Post } from './extra';

export type Intent = 'choose' | 'cycle' | 'community' | 'ec' | 'problem';

export interface Message {
  id: string;
  from: 'user' | 'doctor' | 'auto';
  text: string;
}
export interface Thread {
  id: string;
  topic: string;
  doctor: string;
  messages: Message[];
}
export interface Reminder {
  id: string;
  method: string;
  schedule: string;
}
export interface ChatMessage {
  id: string;
  from: 'user' | 'oremi';
  text: string;
  sources: string[];
  urgent?: boolean;
}

export interface SessionState {
  ageOk: boolean;
  signedIn: boolean;
  name: string;
  phone: string;
  email: string;
  intent: Intent | null;
  answers: Answers;
  priorities: string[];
  saved: string[];
  compare: string[];
  reminders: Reminder[];
  threads: Thread[];
  chat: ChatMessage[];
  consents: { analytics: boolean; aiText: boolean; marketing: boolean };
  discretion: { appLock: boolean; neutralIcon: boolean; hidePreviews: boolean };
  waitlist: boolean;
  devOffline: boolean;
  cycle: CycleState;
  posts: Post[];
  joined: boolean;
}

export const initialState: SessionState = {
  ageOk: false,
  signedIn: false,
  name: '',
  phone: '',
  email: '',
  intent: null,
  answers: {},
  priorities: [],
  saved: [],
  compare: [],
  reminders: [],
  threads: [
    {
      id: 'seed-1',
      topic: 'Sample topic',
      doctor: 'Dr George (sample)',
      messages: [
        { id: 'm1', from: 'user', text: 'Sample question from Test User.' },
        {
          id: 'm2',
          from: 'doctor',
          text: 'Sample reply. Real replies come from a licensed doctor.',
        },
      ],
    },
  ],
  chat: [],
  consents: { analytics: false, aiText: false, marketing: false },
  discretion: { appLock: false, neutralIcon: false, hidePreviews: true },
  waitlist: false,
  devOffline: false,
  cycle: initialCycle,
  posts: initialPosts,
  joined: false,
};

type Set = Dispatch<SetStateAction<SessionState>>;
const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
const uid = () => Math.random().toString(36).slice(2, 10);

export function makeActions(set: Set) {
  const patch = (p: Partial<SessionState>) => set((s) => ({ ...s, ...p }));
  return {
    ...makeExtraActions(set),
    patch,
    setAnswer: (q: string, a: Answer) => set((s) => ({ ...s, answers: { ...s.answers, [q]: a } })),
    toggleSaved: (id: string) => set((s) => ({ ...s, saved: toggle(s.saved, id) })),
    togglePriority: (id: string) => set((s) => ({ ...s, priorities: toggle(s.priorities, id) })),
    toggleCompare: (id: string) => set((s) => ({ ...s, compare: toggle(s.compare, id).slice(-2) })),
    addReminder: (r: Omit<Reminder, 'id'>) =>
      set((s) => ({ ...s, reminders: [...s.reminders, { ...r, id: uid() }] })),
    addThread: (topic: string, text: string, auto?: string) => {
      const id = uid();
      const messages: Message[] = [{ id: uid(), from: 'user', text }];
      if (auto) messages.push({ id: uid(), from: 'auto', text: auto });
      set((s) => ({ ...s, threads: [{ id, topic, doctor: '', messages }, ...s.threads] }));
      return id;
    },
    addMessage: (threadId: string, text: string) =>
      set((s) => ({
        ...s,
        threads: s.threads.map((th) =>
          th.id === threadId
            ? { ...th, messages: [...th.messages, { id: uid(), from: 'user' as const, text }] }
            : th,
        ),
      })),
    addChat: (m: Omit<ChatMessage, 'id'>) =>
      set((s) => ({ ...s, chat: [...s.chat, { ...m, id: uid() }] })),
    signOut: () => set((s) => ({ ...initialState, ageOk: s.ageOk })),
    deleteAll: () => set(() => ({ ...initialState })),
  };
}

export type Actions = ReturnType<typeof makeActions>;
