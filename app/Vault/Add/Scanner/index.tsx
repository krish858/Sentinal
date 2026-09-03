import { View, Text, Button, Alert } from 'react-native'
import React, {useState} from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CameraView, CameraType, useCameraPermissions,BarcodeScanningResult } from 'expo-camera';

const index = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanningEnabled, setScanningEnabled] = useState(true);

  async function onBarcodeScanned({ data }: BarcodeScanningResult) {
    if (!scanningEnabled) return;

    try {
      alert(data);
    } catch (error) {
      Alert.alert("Error", "Failed to validate ticket. Please try again.");
      setScanningEnabled(true);
    }
  }


  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }
  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <SafeAreaView>
        <View>
        <Text>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
      </SafeAreaView>
    );
  }
  return(
    <View className='h-screen w-screen'>
      <SafeAreaView>
        <CameraView
          style={{ flex: 1 }}
          facing="back"
          onBarcodeScanned={onBarcodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["qr"],
          }}
        />
      </SafeAreaView>
    </View>
  )
}

export default index