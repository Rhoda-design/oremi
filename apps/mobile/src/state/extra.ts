import type { Dispatch, SetStateAction } from 'react';
import type { SessionState } from './actions';

export interface Comment {
  id: string;
  author: string;
  text: string;
}
export interface Post {
  id: string;
  author: string;
  time: string;
  text: string;
  likes: number;
  liked: boolean;
  bookmarked: boolean;
  comments: Comment[];
}
export interface CycleState {
  length: number;
  lastPeriod: string | null;
  method: string;
  conditions: string[];
}

export const initialCycle: CycleState = {
  length: 28,
  lastPeriod: null,
  method: '',
  conditions: [],
};

export const initialPosts: Post[] = [
  {
    id: 'p1',
    author: 'Test User',
    time: '9:14am',
    text: 'Sample post. Cultural or religious beliefs can shape how people feel about birth control.',
    likes: 6,
    liked: false,
    bookmarked: false,
    comments: [{ id: 'c1', author: 'Test User 2', text: 'Sample comment.' }],
  },
  {
    id: 'p2',
    author: 'Test User 2',
    time: '9:24am',
    text: 'Sample post. I have a question about what to expect in the first months on a method.',
    likes: 0,
    liked: false,
    bookmarked: false,
    comments: [],
  },
];

type Set = Dispatch<SetStateAction<SessionState>>;
const uid = () => Math.random().toString(36).slice(2, 10);
const mapPost = (set: Set, id: string, fn: (p: Post) => Post) =>
  set((s) => ({ ...s, posts: s.posts.map((p) => (p.id === id ? fn(p) : p)) }));

export function makeExtraActions(set: Set) {
  return {
    setCycle: (c: Partial<CycleState>) => set((s) => ({ ...s, cycle: { ...s.cycle, ...c } })),
    toggleJoin: () => set((s) => ({ ...s, joined: !s.joined })),
    addPost: (text: string, author: string) =>
      set((s) => ({
        ...s,
        posts: [
          {
            id: uid(),
            author,
            time: '',
            text,
            likes: 0,
            liked: false,
            bookmarked: false,
            comments: [],
          },
          ...s.posts,
        ],
      })),
    toggleLike: (id: string) =>
      mapPost(set, id, (p) => ({ ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) })),
    toggleBookmark: (id: string) => mapPost(set, id, (p) => ({ ...p, bookmarked: !p.bookmarked })),
    addComment: (id: string, text: string, author: string) =>
      mapPost(set, id, (p) => ({ ...p, comments: [...p.comments, { id: uid(), author, text }] })),
  };
}
