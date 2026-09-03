import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { TouchableOpacity } from 'react-native'
import { useRouter } from 'expo-router'
import AntDesign from '@expo/vector-icons/AntDesign';
import Foundation from '@expo/vector-icons/Foundation';
import { LinearGradient } from 'expo-linear-gradient'
import Octicons from '@expo/vector-icons/Octicons';

const index = () => {
  const route = useRouter()
  return (
    <View className="bg-[#0B0D0F] h-screen w-screen">
      <SafeAreaView className='h-full w-full'>
        <View className='flex h-full px-4 justify-around'>
          <View>
            <TouchableOpacity className='self-start' onPress={()=>route.back()} >
              <Text className='text-[#ffffff80] text-lg'>Cancel</Text>
            </TouchableOpacity>
          </View>
          <View>
            <Text className='text-white text-4xl font-bold'>Add an account</Text>
            
            <Text className='text-[#ffffff80] w-[80%] '>Two ways in. Scanning is faster and less error-prone.</Text>
          </View>
          {/* lk */}
          
          <View>
            <LinearGradient
              colors={['#16302C', '#101617']}
              start={{ x: 0.2, y: 0 }}
              end={{ x: 0.8, y: 1 }}
              style={{
                borderRadius: 12,
                overflow: "hidden",
                borderColor: "#4ED8C0"
              }}
            >
              <View className='p-8'>
                <View className="h-12 w-12 items-center justify-center rounded-[14px] bg-[#4ED8C0]/[0.14]">
                  <AntDesign name="scan" size={24} color="#4ED8C0" />
                </View>
                <Text className="mt-4.5 text-[19px] font-bold text-[#F4F6F5]">Scan QR code</Text>
                <Text className="mt-1.5 text-[13px] leading-[20px] text-white/50">
                  Point the camera at the QR code shown by the service.
                </Text>
                <TouchableOpacity onPress={()=>route.navigate("/Vault/Add/Scanner")} className='self-start'><Text className="mt-4 text-[13px] font-bold text-[#4ED8C0]">Open scanner →</Text></TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
          <View className='bg-[#15181B] p-8 border-white/[0.07] rounded-2xl'>
            <View className="h-12 w-12 items-center justify-center rounded-[14px] bg-white/6">
                <Foundation name="key" size={24} color="#ffffff99" />
                </View>
                <Text className="mt-4.5 text-[19px] font-bold text-[#F4F6F5]">Enter setup key manually</Text>
                <Text className="mt-1.5 text-[13px] leading-[20px] text-white/50">
                  Type the secret if you can't scan — desktop setup, printed backup codes.
                </Text>
                <TouchableOpacity className='self-start' onPress={()=>route.navigate("/Vault/Add/Manual")}><Text className="mt-4 text-[13px] font-bold text-white">Enter key →</Text></TouchableOpacity>
          </View>
          
          <View className='bg-white/3 p-2 rounded-2xl'>
            <Text className='text-[#ffffff80] rounded-2xl p-3 '> <Octicons name="dot-fill" size={14} color="#4ED8C0" /> Keys never leave this device. Sentinal has no account and no server.</Text>
          </View>
        </View>
      </SafeAreaView>
    </View>
    
  )
}

export default index