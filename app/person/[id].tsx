import { Card } from "@/components/Card";
import { ScreenView } from "@/components/ScreenView";
import { usePeopleStore } from "@/store/peopleStore";
import { useTransactionsStore } from "@/store/transactionsStore";
import { formatCurrency, formatDate } from "@/utils/format";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Minus, Plus, Trash2 } from "lucide-react-native";
import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";

export default function PersonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const person = usePeopleStore((s) => s.people.find((p) => p.id === id));
  const deletePerson = usePeopleStore((s) => s.deletePerson);

  const txStore = useTransactionsStore();
  const transactions = txStore.transactions
    .filter((t) => t.personId === id)
    .sort((a, b) => b.createdAt - a.createdAt);

  if (!person) {
    return (
      <ScreenView className="justify-center items-center">
        <Text className="text-text">Account not found.</Text>
      </ScreenView>
    );
  }

  const handleDelete = () => {
    Alert.alert("Delete Account", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deletePerson(id);
          router.back();
        },
      },
    ]);
  };

  return (
    <ScreenView className="bg-background">
      <View className="p-4 bg-card border-b border-border/50">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-xl font-bold text-text">{person.name}</Text>
            <Text className="text-sm text-textMuted">Account Statement</Text>
          </View>
          <TouchableOpacity onPress={handleDelete}>
            <Trash2 color="#EF4444" size={24} />
          </TouchableOpacity>
        </View>

        <Text className="text-textMuted text-sm font-semibold mb-1">
          Current Balance
        </Text>
        <Text
          className={`text-4xl font-bold mb-4 ${person.balance >= 0 ? "text-success" : "text-danger"}`}
        >
          {formatCurrency(person.balance)}
        </Text>

        <View className="flex-row">
          <TouchableOpacity
            className="flex-1 bg-success/20 p-3 rounded-l-xl items-center flex-row justify-center border-r border-background"
            onPress={() =>
              router.push(`/add-transaction?personId=${id}&type=add`)
            }
          >
            <Plus color="#10B981" size={18} className="mr-1" />
            <Text className="text-success font-bold">Add Funds</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-1 bg-danger/20 p-3 rounded-r-xl items-center flex-row justify-center"
            onPress={() =>
              router.push(`/add-transaction?personId=${id}&type=take`)
            }
          >
            <Minus color="#EF4444" size={18} className="mr-1" />
            <Text className="text-danger font-bold">Take Funds</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <View className="items-center mt-10">
            <Text className="text-textMuted">No transactions yet.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Card className="mb-3 flex-row justify-between items-center">
            <View>
              <Text className="text-text font-bold text-lg mb-1">
                {item.note}
              </Text>
              <Text className="text-textMuted text-xs">
                {formatDate(item.date)}
              </Text>
            </View>
            <View className="items-end">
              <Text
                className={`font-bold text-xl ${item.type === "add" ? "text-success" : "text-danger"}`}
              >
                {item.type === "add" ? "+" : "-"} {formatCurrency(item.amount)}
              </Text>
            </View>
          </Card>
        )}
      />
    </ScreenView>
  );
}
