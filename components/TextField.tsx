import { TextInput } from "react-native";

interface TextFieldProps {
  onChange: (text: string) => void;
  value: string;
  placeholder: string;
  isNumeric?: boolean;
}

export default function TextField({ onChange, value, placeholder, isNumeric }: TextFieldProps) {
  return (
    <TextInput
      className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-full text-white"
      onChangeText={onChange}
      value={value}
      placeholder={placeholder}
      placeholderTextColor="#94a3b8"
      keyboardType={isNumeric ? "numeric" : "default"}
    />
  );
}