import { Card } from "@/components/Card";
import { ScreenView } from "@/components/ScreenView";
import { storage } from "@/storage/mmkv";
import { useItemsStore } from "@/store/itemsStore";
import { usePeopleStore } from "@/store/peopleStore";
import { useTransactionsStore } from "@/store/transactionsStore";
import { formatCurrency } from "@/utils/format";
import { isThisMonth, isThisWeek, isToday } from "date-fns";
import { Download, FileJson, UploadCloud } from "lucide-react-native";
import { useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function ReportsScreen() {
  const { items } = useItemsStore();
  const { transactions } = useTransactionsStore();
  const { people } = usePeopleStore();

  const [filter, setFilter] = useState<"today" | "week" | "month" | "all">(
    "month"
  );

  // Filter items based on selected period
  const filteredItems = items.filter((item) => {
    const d = new Date(item.date);
    if (filter === "today") return isToday(d);
    if (filter === "week") return isThisWeek(d);
    if (filter === "month") return isThisMonth(d);
    return true; // all
  });

  const totalRevenue = filteredItems.reduce((acc, item) => acc + item.total, 0);
  const totalItemsSold = filteredItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  const handleExportJSON = () => {
    const data = {
      items,
      transactions,
      people,
      exportedAt: new Date().toISOString(),
    };

    // In a real app we'd save this using expo-file-system and share it
    // For now we simulate an export
    console.log(JSON.stringify(data, null, 2));
    Alert.alert(
      "Export Successful",
      "Data has been simulated as exported (check console logs)."
    );
  };

  const handleClearData = () => {
    Alert.alert(
      "DANGER: Clear All Data",
      "Are you sure you want to delete everything? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "CLEAR EVERYTHING",
          style: "destructive",
          onPress: () => {
            storage.clearAll();
            Alert.alert(
              "Data Cleared",
              "Please restart the app to see changes."
            );
          },
        },
      ]
    );
  };

  return (
    <ScreenView className="bg-background">
      <ScrollView className="p-4">
        <View className="flex-row justify-between bg-card p-1 rounded-xl mb-6 border border-border/50">
          {(["today", "week", "month", "all"] as const).map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              className={`flex-1 py-3 items-center rounded-lg ${
                filter === f ? "bg-primary" : "bg-transparent"
              }`}
            >
              <Text
                className={`font-semibold capitalize ${
                  filter === f ? "text-white" : "text-textMuted"
                }`}
              >
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Card className="mb-4">
          <Text className="text-textMuted font-bold mb-4 uppercase text-xs">
            Sales Report ({filter})
          </Text>

          <View className="flex-row justify-between mb-2">
            <Text className="text-text">Total Revenue</Text>
            <Text className="text-success font-bold text-lg">
              {formatCurrency(totalRevenue)}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-text">Items Sold</Text>
            <Text className="text-white font-bold text-lg">
              {totalItemsSold}
            </Text>
          </View>
        </Card>

        <Text className="text-text font-bold text-xl mb-4 mt-6">
          Data Management
        </Text>

        <Card className="mb-4">
          <TouchableOpacity
            className="flex-row items-center py-3 border-b border-border/50"
            onPress={handleExportJSON}
          >
            <FileJson color="#3B82F6" size={24} className="mr-4" />
            <Text className="text-text font-bold text-lg flex-1">
              Export Data as JSON
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center py-3 border-b border-border/50"
            onPress={() =>
              Alert.alert(
                "Coming Soon",
                "Backup to cloud will be available soon."
              )
            }
          >
            <UploadCloud color="#10B981" size={24} className="mr-4" />
            <Text className="text-text font-bold text-lg flex-1">
              Backup to Cloud
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center py-3"
            onPress={handleClearData}
          >
            <Download color="#EF4444" size={24} className="mr-4" />
            <Text className="text-danger font-bold text-lg flex-1">
              Factory Reset Database
            </Text>
          </TouchableOpacity>
        </Card>

        <View className="h-20" />
      </ScrollView>
    </ScreenView>
  );
}
