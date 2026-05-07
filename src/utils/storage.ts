//data base အစား သုံးထား။
//utils - reusesable ဖြစ်တဲ့ fun(haper) တွေကိုရေးသည်။

import type { Note } from "../types";

const STORAGE_KEY = "cardnotes_data";  //key value သိမ်းရန်။

export const getNotes = () : Note[]=>{         //Note[] ရှေ့က note အစုအဝေးတွေကို လာမယ်ပြောတာ။
    const notes = localStorage.getItem(STORAGE_KEY)  
    return notes ? JSON.parse(notes) : [];     //notes ရှိရင် [{}]  : [] အလွတ် ပြန်မည်။
};


export const getNote = (id : string) : Note | null=>{         //id နဲ့ရှာမယ်။ note တစ်ခုတည်းကိုပဲ | null  ပြန်မယ်။ 
    const notes = getNotes();                                 //အပေါ်က getnotes ကိုခေါ်ထား။
    return notes.find((note) => note.id === id) || null;             
};


export const saveNote = (note : Omit<Note , 'id' | 'createdAt'>) : Note=>{      //note က obj နဲ့လာမှာ//Omit - typescript code(မလိုတာတွေဖယ်ခဲ့လို့ရတယ်။)
    const notes = getNotes();                           //အရင် အဟောင်းတွေကိုပြန်ခေါ်မယ်။
    const newNote : Note = {                               //newNote - Note ရဲ့ structer ပဲဆိုတာပြန်ပြောပြတာ။
        ...note,
        id : crypto.randomUUID(),
        createdAt : new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY , JSON.stringify([...notes , newNote]));   //stringify - java to json 
    return newNote;
}