import { View, SafeAreaView } from "react-native";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
}

export default function Container({ children }: ContainerProps) {
  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <View className="flex-1 items-center p-6">{children}</View>
    </SafeAreaView>
  );
}