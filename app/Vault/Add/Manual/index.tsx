import { View, Text,TouchableOpacity,TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import React, { useState,useEffect } from 'react'
import { Pressable } from 'react-native'
import {getValueFor,save} from "@/utils/SecureStorage"
import {isValidBase32Secret} from "@/utils/ValidCode"
import * as Crypto from "expo-crypto";
import { listItem } from '@/types'
import { useStore } from '@/store'

const index = () => {

  const route = useRouter()
  const[issuer,setIssuer] = useState("");
  const[name,setName] = useState("")
  const[secret,setSecret] = useState("")
  const[type, setType] = useState<'time' | 'counter'>('time');
  const[color,setColor] = useState("text-[#4ed8c0]/50")
  const[fnlock,setFnlock] = useState<boolean>(true)
  const updatezlist = useStore((state)=> state.setList)
  const zlist  = useStore((state)=>state.zlist)
  useEffect(()=>{
    if(issuer.length >= 1 && name.length >=1  && secret.length >=16 ){
      setColor("text-[#4ed8c0]")
      setFnlock(false)
    }else if(color == "text-[#4ed8c0]"){
      setColor("text-[#4ed8c0]/50")
      setFnlock(true)
    }
  },[issuer,name,secret])

  async function Save(){
    if(fnlock){
      return
    }else{
      const valid = await isValidBase32Secret(secret)
      if(!valid){
        return alert("SETUP KEY NOT VALID")
      }
      if(type == "counter"){
      }else{
        const list: Array<listItem> | undefined = await getValueFor("list")
        const random_id = await Crypto.randomUUID();

        if(list){
          list.push({
            issuer: issuer,
            account: name,
            id: random_id,
            type: type
          })
          await save("list",list)
          updatezlist(list)
        }else{
          await save("list",[{
            issuer: issuer,
            account: name,
            id: random_id,
            type: type
          }])
          updatezlist([{
            issuer: issuer,
            account: name,
            id: random_id,
            type: type
          }])
        }
        await save(random_id,secret)
        route.replace("/Vault")
      }
    }
  }

  return (
    <View className='h-screen w-screen bg-[#0B0D0F]'>
      <SafeAreaView className='h-full w-full'>
        <View className='w-full flex flex-row justify-between p-3'>
          <TouchableOpacity onPress={()=>route.back()} className='self-start'><Text className='text-[#ffffff80] text-xl'>Back</Text></TouchableOpacity>
          <Pressable onPress={Save} className='self-start'><Text className={`${color} text-xl`}>Save</Text></Pressable>
        </View>
        <Text className='text-white p-3 text-4xl font-bold'>Setup key</Text>
        <View className='bg-[#15181B] m-3 p-3 border-white/[0.07] border rounded-2xl gap-2'><Text className='text-white/50 text-lg'>SERVICE / ISSUER</Text><TextInput className='text-white text-xl' value={issuer} onChangeText={setIssuer}/></View>
        <View className='bg-[#15181B] m-3 p-3 border-white/[0.07] border rounded-2xl gap-2'><Text className='text-white/50 text-lg'>ACCOUNT NAME</Text><TextInput className='text-white text-xl' value={name} onChangeText={setName}/></View>
        <View className="rounded-2xl border border-[#4ED8C0]/45 bg-[#12181A] m-3 px-4 py-3.5">
          <Text className="text-lg font-semibold uppercase tracking-[0.66px] text-[#4ED8C0]">Setup key</Text>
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
        <View className="mt-1.5 rounded-2xl border border-white/[0.07] bg-[#15181B] px-4 pb-4 pt-3.5 m-3">
          <Text className="text-lg font-semibold uppercase tracking-[0.66px] text-white/40">Type of key</Text>
          <View className="mt-2.5 flex-row gap-1 rounded-xl bg-white/6 p-0.75">
            {([['time', 'Time based'], ['counter', 'Counter based']] as const).map(([v, labelText]) => (
              <Pressable
                key={v}
                onPress={() => setType(v)}
                className={`flex-1 items-center rounded-[9px] px-2.5 py-2.5 ${type === v ? 'bg-[#4ED8C0]' : ''}`}
              >
                <Text className={`text-lg font-bold ${type === v ? 'text-[#06231F]' : 'text-white/50'}`}>
                  {labelText}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </View>
  )
}

export default index