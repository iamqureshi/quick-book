import { Text, TextInput, TextInputProps, View } from "react-native";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerClassName?: string;
}

export const Input = ({
  label,
  error,
  containerClassName = "",
  className = "",
  ...props
}: InputProps) => {
  return (
    <View className={`mb-4 ${containerClassName}`}>
      {label && (
        <Text className="text-textMuted mb-2 font-medium">{label}</Text>
      )}
      <TextInput
        placeholderTextColor="#64748B"
        className={`bg-card text-text px-4 py-3 rounded-xl border ${
          error ? "border-danger" : "border-border/50 focus:border-primary"
        } ${className}`}
        {...props}
      />
      {error && <Text className="text-danger mt-1 text-sm">{error}</Text>}
    </View>
  );
};
