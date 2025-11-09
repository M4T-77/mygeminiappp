import { Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ButtonProps {
  onPress: () => void;
  title: string;
  isLoading?: boolean;
  disabled?: boolean;
  icon?: React.ComponentProps<typeof Ionicons>["name"];
  fullWidth?: boolean;
  loadingText?: string;
}

export default function Button({ onPress, title, isLoading, disabled, icon, fullWidth = true, loadingText = 'Cargando...' }: ButtonProps) {
  return (
    <TouchableOpacity
      className={`p-4 rounded-full flex-row items-center justify-center ${
        fullWidth ? 'w-full' : 'self-center'
      } ${
        disabled ? 'bg-slate-600' : 'bg-sky-500'
      }`}
      onPress={onPress}
      disabled={disabled}
    >
      {icon && <Ionicons name={icon} size={24} color="white" style={{ marginRight: 8 }} />}
      <Text className="text-white text-lg font-bold">
        {isLoading ? loadingText : title}
      </Text>
    </TouchableOpacity>
  );
}