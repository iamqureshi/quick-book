import { ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenViewProps extends ViewProps {
  children: React.ReactNode;
}

export const ScreenView = ({
  children,
  className = "",
  ...props
}: ScreenViewProps) => {
  return (
    <SafeAreaView className={`flex-1 bg-background ${className}`} {...props}>
      {children}
    </SafeAreaView>
  );
};
