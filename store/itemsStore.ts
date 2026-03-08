import { zustandStorage } from "@/storage/mmkv";
import { ItemRecord } from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface ItemsState {
  items: ItemRecord[];
  addItem: (item: Omit<ItemRecord, "id" | "total" | "createdAt">) => void;
  deleteItem: (id: string) => void;
  clearAll: () => void;
}

export const useItemsStore = create<ItemsState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const id = Math.random().toString(36).substring(2, 9);
          const total = item.quantity * item.price;
          const newItem: ItemRecord = {
            ...item,
            id,
            total,
            createdAt: Date.now(),
          };
          return { items: [newItem, ...state.items] };
        }),
      deleteItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),
      clearAll: () => set({ items: [] }),
    }),
    {
      name: "items-storage",
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);
