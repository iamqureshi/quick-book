import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { ScreenView } from "@/components/ScreenView";
import { usePeopleStore } from "@/store/peopleStore";
import { useTransactionsStore } from "@/store/transactionsStore";
import { formatDate, formatTime } from "@/utils/format";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

export default function AddTransactionScreen() {
  const router = useRouter();
  const { personId, type } = useLocalSearchParams<{
    personId: string;
    type: "add" | "take";
  }>();
  const addTransaction = useTransactionsStore((s) => s.addTransaction);
  const person = usePeopleStore((s) => s.people.find((p) => p.id === personId));

  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date());

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const isAdd = type === "add";

  const handleSave = () => {
    if (!amount || !note) {
      alert("Please fill amount and note");
      return;
    }

    addTransaction({
      personId: personId as string,
      amount: Number(amount),
      type: type as "add" | "take",
      note,
      date: date.toISOString(),
    });

    router.back();
  };

  return (
    <ScreenView className="p-4 bg-background">
      <Text className="text-textMuted text-lg mb-4">
        {isAdd ? "Adding funds to" : "Taking funds from"}{" "}
        <Text className="font-bold text-text">{person?.name}</Text>
      </Text>

      <Input
        label="Amount (₹)"
        placeholder="Enter amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
        className={isAdd ? "text-success" : "text-danger"}
      />

      <Input
        label="Note / Description"
        placeholder="What was this for?"
        value={note}
        onChangeText={setNote}
      />

      <View className="mb-4">
        <Text className="text-textMuted mb-2 font-medium">Date & Time</Text>
        <View className="flex-row">
          <Button
            label={formatDate(date)}
            variant="secondary"
            className="flex-1 mr-2"
            onPress={() => setShowDatePicker(true)}
          />
          <Button
            label={formatTime(date)}
            variant="secondary"
            className="flex-1 ml-2"
            onPress={() => setShowTimePicker(true)}
          />
        </View>
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) {
              const newDate = new Date(date);
              newDate.setFullYear(
                selectedDate.getFullYear(),
                selectedDate.getMonth(),
                selectedDate.getDate()
              );
              setDate(newDate);
            }
          }}
        />
      )}

      {showTimePicker && (
        <DateTimePicker
          value={date}
          mode="time"
          onChange={(event, selectedDate) => {
            setShowTimePicker(false);
            if (selectedDate) {
              const newDate = new Date(date);
              newDate.setHours(
                selectedDate.getHours(),
                selectedDate.getMinutes()
              );
              setDate(newDate);
            }
          }}
        />
      )}

      <Button
        label={isAdd ? "Confirm Add Funds" : "Confirm Take Funds"}
        variant={isAdd ? "primary" : "danger"}
        className="mt-6"
        onPress={handleSave}
      />
    </ScreenView>
  );
}
