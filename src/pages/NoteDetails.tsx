import { redirect, useLoaderData, type LoaderFunctionArgs } from "react-router"
import { getNote } from "../utils/storage";
import type { Note } from "../types";
import { useEffect } from "react";


export const noteDetailLoader = ({params}: LoaderFunctionArgs) => {
    if(!params.id) throw redirect("/");

    const note = getNote(params.id);
    if (!note) throw redirect("/");

    return note;
}

function NoteDetails() {

    const note = useLoaderData() as Note;

    useEffect(()=>{
        document.title = `CardNotes | ${note.title}`;
        return ()=>{
            document.title = "CardNotes."
        };
    },[note.title]);

  return (
    <div className="space-y-4">
        <h1 className="text-2xl font-bold">{note.title}</h1>
        <p className="text-sm text-zinc-500">
            createdAt : {new Date(note.createdAt).toLocaleDateString()}</p>
        <p className="p-6 bg-zinc-100 dark:bg-zinc-900 rounded-xl leading-relaxed whitespace-pre-wrap">{note.content}</p>
    </div>
  )
}

export default NoteDetails