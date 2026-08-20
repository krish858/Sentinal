import React, { useEffect } from "react";
import { Text, View } from "react-native";
import {useStore} from "@/store/index"
import { Redirect } from "expo-router";

const index = () => {
  const accountExsist: boolean = useStore((state:any)=> state.accountExsist )

  if(!accountExsist){
    return <Redirect href={"/Vault"} />
  }else{
    return <Redirect href={"/Vault/empty"} />
  }
};

export default index;
