//type တွေကို ကြေညာဖို့အတွက် 
//type မှားရင် ခွဲဖို့လို user type note type

//global အနေနဲ့ကြေညာထားသည်။

export interface Note{
    id: string;
    title : string;
    content : string;
    createdAt : string;
}

export type Theme = "light" | "dark"