import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import { ScreenView } from "@/components/ScreenView";
import { usePeopleStore } from "@/store/peopleStore";
import { formatCurrency, formatDate } from "@/utils/format";
import { useRouter } from "expo-router";
import { Search, User, UserPlus } from "lucide-react-native";
import { useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function PeopleScreen() {
  const { people, addPerson } = usePeopleStore();
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newPersonName, setNewPersonName] = useState("");

  const filteredPeople = people.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateAccount = () => {
    if (newPersonName.trim() === "") return;
    addPerson(newPersonName.trim());
    setNewPersonName("");
    setShowAdd(false);
  };

  return (
    <ScreenView className="bg-background">
      <View className="px-4 py-2 flex-row items-center border-b border-border/50 bg-card">
        <Search color="#94A3B8" size={20} className="mr-2" />
        <TextInput
          placeholder="Search people..."
          placeholderTextColor="#64748B"
          className="flex-1 text-text h-12"
          value={search}
          onChangeText={setSearch}
        />
        <TouchableOpacity onPress={() => setShowAdd(!showAdd)} className="p-2">
          {showAdd ? <User color="#F8FAFC" /> : <UserPlus color="#3B82F6" />}
        </TouchableOpacity>
      </View>

      {showAdd && (
        <View className="p-4 bg-card border-b border-border/50">
          <Text className="text-text font-bold mb-2">Create New Account</Text>
          <Input
            placeholder="Account Name (e.g., Adnaan)"
            value={newPersonName}
            onChangeText={setNewPersonName}
          />
          <Button label="Create Account" onPress={handleCreateAccount} />
        </View>
      )}

      <FlatList
        data={filteredPeople}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center mt-20">
            <UserPlus color="#64748B" size={48} />
            <Text className="text-textMuted text-lg mt-4">
              No accounts found.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/person/${item.id}`)}
            activeOpacity={0.7}
          >
            <Card className="mb-4 flex-row items-center justify-between">
              <View className="flex-row items-center flex-1">
                <View className="h-12 w-12 bg-primary/20 rounded-full items-center justify-center mr-4">
                  <Text className="text-primary font-bold text-lg">
                    {item.name.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text className="text-lg font-bold text-text">
                    {item.name}
                  </Text>
                  <Text className="text-textMuted text-xs">
                    Since {formatDate(item.createdAt)}
                  </Text>
                </View>
              </View>
              <View className="items-end">
                <Text className="text-textMuted text-xs font-semibold uppercase mb-1">
                  Balance
                </Text>
                <Text
                  className={`font-bold text-lg ${
                    item.balance >= 0 ? "text-success" : "text-danger"
                  }`}
                >
                  {formatCurrency(item.balance)}
                </Text>
              </View>
            </Card>
          </TouchableOpacity>
        )}
      />
    </ScreenView>
  );
}
