import { useEffect, useState, useCallback, useRef } from "react";
import { Text, View, StyleSheet, Alert } from "react-native";
import { CameraView, Camera } from "expo-camera";
import { getContentByQr } from "../api/qr.api";

export default function ScanQrScreen({ navigation }: any) {
  const [permission, setPermission] = useState<boolean | null>(null);
  const scanningRef = useRef(false);

  useEffect(() => {
    Camera.requestCameraPermissionsAsync().then(({ status }) => {
      setPermission(status === "granted");
    });
  }, []);

  const handleScan = useCallback(
    async ({ data }: { data: string }) => {
      if (scanningRef.current) return; // prevent double fire
      scanningRef.current = true;

      try {
        const response = await getContentByQr(data);

        navigation.navigate("BrowseTab", {
          screen: "ContentDetail",
          params: { content:response.content },
        });
      } catch (error) {
        Alert.alert(
          "Invalid QR",
          "We couldn’t find any content for this QR code.",
          [{ text: "OK", onPress: () => (scanningRef.current = false) }]
        );
      }
    },
    [navigation]
  );

  if (permission === null) {
    return (
      <View style={styles.center}>
        <Text>Requesting camera permission…</Text>
      </View>
    );
  }

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>No camera access</Text>
      </View>
    );
  }

  return (
    <View style={StyleSheet.absoluteFill}>
      <CameraView
        style={StyleSheet.absoluteFill}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={handleScan}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
