import * as SecureStore from 'expo-secure-store';


export async function save<T>(key:string, value:T) {
  return await SecureStore.setItemAsync(key, JSON.stringify(value));
}


export async function getValueFor<T>(key:string): Promise<T | undefined> {
  let result = await SecureStore.getItemAsync(key);
  return result ?  JSON.parse(result) as T : undefined 
}

export async function removeKey(key:string){
  return await SecureStore.deleteItemAsync(key)
}