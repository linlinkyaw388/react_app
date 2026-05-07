//custom hook ကို theme အတွက်သုံး။        
                                        // intinalValue - theme အတွက်သုံးရင် dark | lignht | note | other

import { useState } from "react"

                                                               //return သူ့ကိုသုံးမယ့် state ရဲ့ value , value တွေကို ပြောင်းလဲလို့ရမယ့် callback fun 
export const useLocalStorage = <T>(key : string , initialValue : T) : [T , (value: T)=>void]=>{  //

    const [storedValue,setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.log(error);
            return initialValue;
        }
    });

    const setValue = (value : T)=>{                 //value အပြောင်းအလဲရှိတဲ့သည်ရှိသော် setstoredvalue ကို ရော localstored ကို update လုပ်မယ်။
        try{
            setStoredValue(value);
            window.localStorage.setItem(key , JSON.stringify(value))
        }catch(error){
            console.log(error);
        }
    };

    return [storedValue,setValue];

}