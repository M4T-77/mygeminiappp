import { GoogleGenAI } from "@google/genai";
import { useState } from "react";
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import Button from "../components/Button";
import Container from "../components/Container";
import TextField from "../components/TextField";
import * as Speech from 'expo-speech';

export default function Index() {
  const [response, setResponse] = useState("");
  const [value, setValue] = useState("");
  const [isLoading, setisLoading] = useState(false);
  const [isReading, setisReading] = useState(false);

  const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

  const consultarGemini = async (pregunta: string) => {
    if (!pregunta.trim()) return;

    if (!API_KEY) {
      Alert.alert("Error", "No se encontró la API Key. Verifica tu archivo .env");
      return;
    }

    setisLoading(true);
    setResponse("");

    try {
      const ai = new GoogleGenAI({ apiKey: API_KEY });

      const res = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: `Responde siempre en español: ${pregunta}`,
      });

      if (res.text != undefined) {
        setResponse(res.text);
      } else {
        setResponse("No se pudo obtener la respuesta");
      }
    } catch (err) {
      console.log(err);
      setResponse("Error al consultar a Gemini. Verifica tu API key.");
    } finally {
      setisLoading(false);
    }
  };

  const handleSubmit = () => {
    consultarGemini(value);
  };

  const readResponse = () => {
    setisReading(true);
    Speech.speak(response, {
      language: 'es-MX',
      onDone: () => setisReading(false),
      onError: () => {
        Alert.alert("Error", "No se pudo leer la respuesta en voz alta.");
        setisReading(false);
      },
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <Container>
        <Text className="text-4xl font-extrabold text-white text-center mb-2">
          Asistente Gemini AI
        </Text>
        <Text className="text-lg text-sky-400 text-center mb-10">
          Haz cualquier pregunta
        </Text>

        <View className="w-full mb-5">
          <TextField
            placeholder="Escribe tu pregunta aquí..."
            value={value}
            onChange={setValue}
          />
        </View>

        <Button
          title="Preguntar a Gemini"
          onPress={handleSubmit}
          isLoading={isLoading}
          disabled={isLoading || !value.trim()}
        />

        {response ? (
          <View className="mt-5">
            <Button
              title="Leer mensaje"
              loadingText="Leyendo..."
              onPress={readResponse}
              disabled={isReading}
              isLoading={isReading}
              icon="volume-high-outline"
              fullWidth={false}
            />
          </View>
        ) : null}

        {isLoading && (
          <View className="my-5">
            <ActivityIndicator size="large" color="#38bdf8" />
          </View>
        )}

        {response ? (
          <ScrollView className="flex-1 w-full bg-slate-800 rounded-xl p-5 my-5 border border-slate-700">
            <Text className="text-lg font-bold text-sky-400 mb-3">
              Respuesta:
            </Text>
            <Text className="text-base text-slate-300">
              {response}
            </Text>
          </ScrollView>
        ) : null}
      </Container>
    </KeyboardAvoidingView>
  );
}