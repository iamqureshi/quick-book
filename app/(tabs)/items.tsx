import { Card } from "@/components/Card";
import { ScreenView } from "@/components/ScreenView";
import { useItemsStore } from "@/store/itemsStore";
import { formatCurrency, formatDate } from "@/utils/format";
import { useRouter } from "expo-router";
import { Package, Plus, Trash2 } from "lucide-react-native";
import { FlatList, Text, TouchableOpacity, View } from "react-native";

export default function ItemsScreen() {
  const { items, deleteItem } = useItemsStore();
  const router = useRouter();

  return (
    <ScreenView className="bg-background">
      <View className="flex-row justify-between items-center p-4">
        <Text className="text-2xl font-bold text-text">Inventory</Text>
        <TouchableOpacity
          className="bg-primary h-12 w-12 rounded-full items-center justify-center shadow-lg"
          onPress={() => router.push("/add-item")}
        >
          <Plus color="#fff" size={24} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center mt-20">
            <Package color="#64748B" size={48} />
            <Text className="text-textMuted text-lg mt-4">
              No items recorded.
            </Text>
            <Text className="text-border text-sm mt-2 font-medium">
              Click + to add.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Card className="mb-4">
            <View className="flex-row justify-between items-start mb-2">
              <View>
                <Text className="text-lg font-bold text-text">{item.name}</Text>
                <Text className="text-textMuted text-sm">
                  {formatDate(item.date)}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => deleteItem(item.id)}
                className="p-2 -mr-2 -mt-2"
              >
                <Trash2 color="#EF4444" size={20} />
              </TouchableOpacity>
            </View>
            <View className="flex-row justify-between mt-2 pt-2 border-t border-border/50">
              <View>
                <Text className="text-textMuted text-xs">Qty & Price</Text>
                <Text className="text-text font-medium mt-1">
                  {item.quantity} x {formatCurrency(item.price)}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-textMuted text-xs">Total</Text>
                <Text className="text-success font-bold text-lg mt-1">
                  {formatCurrency(item.total)}
                </Text>
              </View>
            </View>
          </Card>
        )}
      />
    </ScreenView>
  );
}

// Ensure the icon is imported for the empty state
