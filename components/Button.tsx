import { Text, TouchableOpacity } from "react-native";

interface ButtonProps {
  onPress: () => void;
  title: string;
  isLoading?: boolean;
  disabled?: boolean;
}

export default function Button({ onPress, title, isLoading, disabled }: ButtonProps) {
  return (
    <TouchableOpacity
      className={`w-full p-4 rounded-full items-center ${
        disabled ? 'bg-slate-600' : 'bg-sky-500'
      }`}
      onPress={onPress}
      disabled={disabled}
    >
      <Text className="text-white text-lg font-bold">
        {isLoading ? 'Cargando...' : title}
      </Text>
    </TouchableOpacity>
  );
}