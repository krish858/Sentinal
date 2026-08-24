import { View, Text,TouchableOpacity,TextInput } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Pressable } from 'react-native'

const index = () => {

  const route = useRouter()
  const[issuer,setIssuer] = useState("");
  const[name,setName] = useState("")
  const[secret,setSecret] = useState("")

  return (
    <View className='h-screen w-screen bg-[#0B0D0F]'>
      <SafeAreaView className='h-full w-full'>
        <View className='w-full flex flex-row justify-between p-3'>
          <TouchableOpacity onPress={()=>route.back()} className='self-start'><Text className='text-[#ffffff80] text-xl'>Back</Text></TouchableOpacity>
          <TouchableOpacity className='self-start'><Text className='text-[#4ed8c080] text-xl'>Save</Text></TouchableOpacity>
        </View>
        <Text className='text-white p-3 text-4xl font-bold'>Setup key</Text>
        <View className='bg-[#15181B] m-3 p-3 border-white/[0.07] border rounded-2xl gap-2'><Text className='text-white/50 text-lg'>SERVICE / ISSUER</Text><TextInput className='text-white text-xl' value={issuer} onChangeText={setIssuer}/></View>
        <View className='bg-[#15181B] m-3 p-3 border-white/[0.07] border rounded-2xl gap-2'><Text className='text-white/50 text-lg'>ACCOUNT NAME</Text><TextInput className='text-white text-xl' value={name} onChangeText={setName}/></View>
        <View className="rounded-2xl border border-[#4ED8C0]/45 bg-[#12181A] m-3 px-4 py-3.5">
          <Text className="text-[11px] font-semibold uppercase tracking-[0.66px] text-[#4ED8C0]">Setup key</Text>
          <TextInput
            value={secret}
            onChangeText={setSecret}
            placeholder="JBSW Y3DP EHPK 3PXP"
            placeholderTextColor="rgba(255,255,255,0.25)"
            autoCapitalize="characters"
            autoCorrect={false}
            multiline
            selectionColor="#4ED8C0"
            className="mt-1.5 p-0 text-[17px] font-semibold leading-6.25 tracking-[1.4px] text-[#F4F6F5]"
          />
          <Text className="mt-2 text-[11.5px] font-medium text-white/35">Base32 · spaces ignored</Text>
        </View>
      </SafeAreaView>
    </View>
  )
}

export default index