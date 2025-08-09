import { create } from "zustand";
import {useState} from "react"

const useAppStore = create((set, get) => ({
    isMobileLeft : false,
    isMobileRight : false,
    
    mobileRight : ()=>{
        set({isMobileRight:!get().isMobileRight})
    },
    mobileLeft : ()=>{
        set({isMobileLeft:!get().isMobileLeft})
    },
}))

export default useAppStore