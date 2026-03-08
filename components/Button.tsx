import {
    ActivityIndicator,
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
} from "react-native";

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: "primary" | "secondary" | "danger";
  isLoading?: boolean;
}

export const Button = ({
  label,
  variant = "primary",
  isLoading,
  className = "",
  ...props
}: ButtonProps) => {
  const bgColors = {
    primary: "bg-primary",
    secondary: "bg-border/50",
    danger: "bg-danger/90",
  };

  const textColors = {
    primary: "text-white",
    secondary: "text-text",
    danger: "text-white",
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      className={`${bgColors[variant]} py-4 px-6 rounded-xl flex-row justify-center items-center ${
        props.disabled ? "opacity-50" : ""
      } ${className}`}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === "primary" ? "#fff" : "#fff"} />
      ) : (
        <Text className={`${textColors[variant]} font-bold text-lg`}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};
