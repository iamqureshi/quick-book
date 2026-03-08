import { View, ViewProps } from "react-native";

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export const Card = ({ children, className = "", ...props }: CardProps) => {
  return (
    <View
      className={`bg-card rounded-2xl p-4 shadow-sm border border-border/50 ${className}`}
      {...props}
    >
      {children}
    </View>
  );
};
