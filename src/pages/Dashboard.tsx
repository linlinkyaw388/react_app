import { Link, useLoaderData } from "react-router";
import { getNotes } from "../utils/storage"
import type { Note } from "../types";
import { useState } from "react";



export const dashboardLoader = ()=>{
    return getNotes();
}

function Dashboard() {

    const notes =  useLoaderData() as Note[];    //Note ကအများနဲ့မို့ [] နဲ့ပေး။

    const [search , setSearch] = useState("");

    const filterNotes = notes.filter((note)=> note.title.toLowerCase().includes(search.toLowerCase()));


  return (
    <div className="space-y-6">

        <input type="text"
        placeholder="search notes..."
        className="w-full p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-transparent"
                    // value အပြောင်းအလဲဖြစ်ခဲ့လို့ရှိရင် 
        onChange={(event) => setSearch(event.target.value)} />   

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">                                   
            {filterNotes.map(note => (                    //{} ဆို jsx return ပြန်ရမှာမလို့ ()            
                <Link to={`/notes/${note.id}`} key={note.id}            //     //dynamic မို့လို့ note.id     
                className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-xl
                hover:shadow-md transition-shadow">       
                    <h2 className="text-lg- font-semibold mb-2">{note.title}</h2>
                    <p className="text-zinc-500 dark:text-zinc-400 line-clamp-3">{note.content}</p>
                </Link>     
            ))}

            {filterNotes.length === 0 && (<p className="text-zinc-500">No notes found.</p>) }               
        </div>
    </div>
  )
}

export default Dashboard