import CodeCard from "@/components/CodeCard";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter  } from "expo-router";

const index = () => {

  const route = useRouter()

  return (
    <View className="bg-[#0B0D0F] h-screen w-screen">
      <SafeAreaView className="h-full w-full">
        <View className="flex flex-row justify-between items-baseline p-3">
          <Text className="text-[#F4F6F5] text-4xl font-bold">Vault</Text>
          <Text className="text-[#3A3B3C] text-lg">{1} accounts</Text>
        </View>
        <View className="bg-[#13161A] p-4 mx-3 rounded-2xl flex flex-row items-center border-1 border-white/6">
          <View className="px-2">
            <Ionicons name="search-outline" size={15} color="white" />
          </View>
          <View className="w-[90%]">
            <TextInput
              placeholder="Search accounts"
              placeholderTextColor="#fffffd59"
              className="text-[#F4F6F5]"
              style={{ width: "100%", fontSize: 16 }}
            />
          </View>
        </View>
        <View className="h-full w-full">
          <View className="p-3 h-[70%] w-full">
            <ScrollView contentContainerClassName="gap-y-4" showsVerticalScrollIndicator={false}>
              
              <CodeCard issuer="Ledger Desk" label="a.reyes@ledgerdesk.com" code="704218"/>
              <CodeCard issuer="Ledger Desk" label="a.reyes@ledgerdesk.com" code="704218"/>
              <CodeCard issuer="Ledger Desk" label="a.reyes@ledgerdesk.com" code="704218"/>
              <CodeCard issuer="Ledger Desk" label="a.reyes@ledgerdesk.com" code="704218"/>
              <CodeCard issuer="Ledger Desk" label="a.reyes@ledgerdesk.com" code="704218"/>
              <CodeCard issuer="Ledger Desk" label="a.reyes@ledgerdesk.com" code="704218"/>
              <CodeCard issuer="Ledger Desk" label="a.reyes@ledgerdesk.com" code="704218"/>
              <CodeCard issuer="Ledger Desk" label="a.reyes@ledgerdesk.com" code="704218"/>
              
            </ScrollView>
          </View>
          <View className=" flex items-end justify-center p-4">
            <View className="bg-[#4ED8C0] h-13.75 w-13.75 rounded-2xl">
              <TouchableOpacity onPress={()=>route.navigate("/Vault/Add")} className="h-full flex items-center justify-center">
                <Ionicons name="add-outline" size={28} color="black" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default index;
