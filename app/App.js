import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { io } from "socket.io-client";

const URL = process.env.EXPO_PUBLIC_SERVER_URL;

export default function App() {
  const [status, setStatus] = useState("Menghubungkan...");
  useEffect(() => {
    const socket = io(URL, { transport: ["websocket"] });
    socket.on("sapa", (data) => setStatus(data.pesan));
    socket.on("connect_error", () => setStatus("Gagal terhubung ke " + URL));
    return () => socket.disconnect();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20 }}>{status}</Text>
    </View>
  );
}
