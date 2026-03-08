import { useItemsStore } from "@/store/itemsStore";
import { usePeopleStore } from "@/store/peopleStore";
import { useTransactionsStore } from "@/store/transactionsStore";

export function useAppStatus() {
  const itemsCount = useItemsStore((state) => state.items.length);
  const peopleCount = usePeopleStore((state) => state.people.length);
  const txCount = useTransactionsStore((state) => state.transactions.length);

  return { itemsCount, peopleCount, txCount };
}
