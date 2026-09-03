import {create} from 'zustand'
import {listItem} from "@/types"

type Store = {
  zlist: listItem[];
  setList: (zlist: listItem[]) => void;
};


export const useStore = create<Store>((set)=>({
    zlist: [],
    setList: (zlist) => {set({zlist})},
}))
