import React, { useEffect,useState } from "react";
import { Redirect } from "expo-router";
import {getValueFor} from "@/utils/SecureStorage"
import { listItem } from "@/types";
import { View,ActivityIndicator } from "react-native";
import { useStore } from "@/store";

const index = () => {
  const[screen,setScreen] = useState<"/Vault" | "/Vault/empty" | null>(null)
  const updatezlist = useStore((state)=> state.setList)
  useEffect(():any =>{
    async function start(){
      const list = await getValueFor<listItem[]>("list");
      if (list && list.length > 0) {
        updatezlist(list)
        setScreen("/Vault");
      } else {
        setScreen("/Vault/empty");
      }

    }
    start()
  },[])

  if(screen){
    return <Redirect href={screen} /> 
  }

  return(<View className="h-screen w-screen bg-[#0B0D0F] flex justify-center items-center">
    <ActivityIndicator size="large" />
  </View>)
};

export default index;
