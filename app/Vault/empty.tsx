import Feather from "@expo/vector-icons/Feather";
import { Text, TouchableHighlight, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function Index() {
  const route = useRouter()
  return (
    <View className="bg-[#0B0D0F] h-screen w-screen">
      <SafeAreaView>
        <Text className="text-white text-4xl font-bold px-6">Vault</Text>
        <View className="h-full w-full flex items-center justify-center">
          <View className="p-8">
            <Feather name="shield" size={64} color="#4ED8C0" />
          </View>
          <View className="flex items-center w-full mb-[40%]">
            <Text className="text-white text-3xl">No account yet</Text>
            <Text className="text-lg text-gray-400 text-center w-[80%] p-4">
              Add your first account and Sentinal will generate its codes on
              this device — offline, always.
            </Text>
            <TouchableOpacity onPress={()=>route.navigate("/Vault/Add")} className="bg-[#4ED8C0] w-[85%] p-4 rounded-full">
              <Text className="text-center font-semibold">Add Accout</Text>
            </TouchableOpacity>
            <TouchableHighlight>
              <Text className="text-gray-400 pt-3">Restore from backup</Text>
            </TouchableHighlight>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
