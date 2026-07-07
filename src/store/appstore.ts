import { create } from 'zustand';

import type { State } from '@/types/type';

export const useQuizStore = create<State>(set => ({
  state: null,
  setSate: id =>
    set({
      state: id,
    }),
}));
