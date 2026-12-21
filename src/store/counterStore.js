/*import { create } from "zustand";
import { persist } from "zustand/middleware";
const useCounterStore = create(
    persit(
        (set) => ({
            count: 10,

            increment: () =>
                set((state)=> ({
                    count: state.count + 1
                })),

                decrement: () =>
                    set((state)=>({
                        count: state.count - 1
                    })),

                    reset: () => set({count: 0})
        }),

        {
            name: "counter-storage"
        }
    )
);

export default useCounterStore;*/

import { create } from 'zustand';

const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));

export default useCounterStore;
