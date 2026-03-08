import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { ScreenView } from "@/components/ScreenView";
import { useItemsStore } from "@/store/itemsStore";
import { formatDate } from "@/utils/format";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

export default function AddItemScreen() {
  const router = useRouter();
  const { addItem } = useItemsStore();

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = () => {
    if (!name || !quantity || !price) {
      alert("Please fill all fields");
      return;
    }

    addItem({
      name,
      quantity: Number(quantity),
      price: Number(price),
      date: date.toISOString(),
    });

    router.back();
  };

  return (
    <ScreenView className="p-4 bg-background">
      <Input
        label="Item Name"
        placeholder="E.g., Laptop, Keyboard, Office Desk"
        value={name}
        onChangeText={setName}
      />

      <Input
        label="Quantity"
        placeholder="Number of items"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />

      <Input
        label="Price per Item (₹)"
        placeholder="Enter price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <View className="mb-6">
        <Text className="text-textMuted mb-2 font-medium">Record Date</Text>
        <Button
          label={formatDate(date.toISOString())}
          variant="secondary"
          onPress={() => setShowDatePicker(true)}
        />
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) setDate(selectedDate);
            }}
          />
        )}
      </View>

      <View className="mt-4">
        <Text className="text-text text-lg mb-2">
          Total Expected:{" "}
          <Text className="font-bold text-success">
            ₹{(Number(quantity || 0) * Number(price || 0)).toFixed(2)}
          </Text>
        </Text>
      </View>

      <Button label="Save Item" className="mt-6" onPress={handleSave} />
    </ScreenView>
  );
}
