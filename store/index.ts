import {create} from 'zustand'

export const useStore = create((set)=>({
    accountExsist : false,
    setAccountExsist: (bool:boolean) => set({accountExsist : bool})
}))
