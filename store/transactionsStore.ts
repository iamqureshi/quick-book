import { zustandStorage } from "@/storage/mmkv";
import { usePeopleStore } from "@/store/peopleStore";
import { Transaction } from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface TransactionsState {
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, "id" | "createdAt">) => void;
  deleteTransaction: (id: string, revertBalance?: boolean) => void;
  getTransactionsByPerson: (personId: string) => Transaction[];
  clearAll: () => void;
}

export const useTransactionsStore = create<TransactionsState>()(
  persist(
    (set, get) => ({
      transactions: [],
      addTransaction: (tx) => {
        const id = Math.random().toString(36).substring(2, 9);
        const newTx: Transaction = {
          ...tx,
          id,
          createdAt: Date.now(),
        };

        // Also update the person's balance
        usePeopleStore
          .getState()
          .updateBalance(tx.personId, tx.amount, tx.type);

        set((state) => ({ transactions: [newTx, ...state.transactions] }));
      },
      deleteTransaction: (id, revertBalance = true) =>
        set((state) => {
          const tx = state.transactions.find((t) => t.id === id);
          if (tx && revertBalance) {
            // Reverse the transaction: if it was 'add', we 'take' equivalent amount
            const reverseType = tx.type === "add" ? "take" : "add";
            usePeopleStore
              .getState()
              .updateBalance(tx.personId, tx.amount, reverseType);
          }
          return {
            transactions: state.transactions.filter((t) => t.id !== id),
          };
        }),
      getTransactionsByPerson: (personId) => {
        return get().transactions.filter((t) => t.personId === personId);
      },
      clearAll: () => set({ transactions: [] }),
    }),
    {
      name: "transactions-storage",
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);
