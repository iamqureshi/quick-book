import { zustandStorage } from "@/storage/mmkv";
import { Person } from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface PeopleState {
  people: Person[];
  addPerson: (name: string, initialBalance?: number) => void;
  updateBalance: (id: string, amount: number, type: "add" | "take") => void;
  deletePerson: (id: string) => void;
  clearAll: () => void;
}

export const usePeopleStore = create<PeopleState>()(
  persist(
    (set) => ({
      people: [],
      addPerson: (name, initialBalance = 0) =>
        set((state) => {
          const id = Math.random().toString(36).substring(2, 9);
          const newPerson: Person = {
            id,
            name,
            balance: initialBalance,
            createdAt: Date.now(),
          };
          return { people: [newPerson, ...state.people] };
        }),
      updateBalance: (id, amount, type) =>
        set((state) => ({
          people: state.people.map((person) => {
            if (person.id === id) {
              const newBalance =
                type === "add"
                  ? person.balance + amount
                  : person.balance - amount;
              return { ...person, balance: newBalance };
            }
            return person;
          }),
        })),
      deletePerson: (id) =>
        set((state) => ({
          people: state.people.filter((p) => p.id !== id),
        })),
      clearAll: () => set({ people: [] }),
    }),
    {
      name: "people-storage",
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);
