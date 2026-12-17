// Authoring helpers for Book 2 readings. | marks intentional word boundaries.
export const line=(speaker,text,pinyin,translation,note)=>({speaker,text,pinyin,translation,note});
// Set main readings keep the Book 2 Unit 4 line shape (speaker last, optional).
export const said=(speaker,text,pinyin,translation,note)=>speaker?{text,pinyin,translation,note,speaker}:{text,pinyin,translation,note};
export const q=(prompt,options,answer,evidence,explanation)=>({prompt,options,answer,evidence,explanation});
export const dense=(unit,title,presentation,setup,grammarIds,lines,questions,tips,glosses={})=>({book:2,format:'dense',unit,title,presentation,setup,grammarIds,lines,questions,tips,glosses});
export const mini=(unit,title,presentation,setup,grammarIds,lines,questions,tips,glosses={})=>({book:2,format:'mini',short:true,unit,title,presentation,setup,grammarIds,lines,questions,tips,glosses});
export const main=(title,kind,setup,grammarIds,lines,questions,tips,glosses={})=>({title,kind,setup,grammarIds,lines,questions,tips,glosses});
// Phrase-backed readings take text, pinyin and meaning from canonical course phrases at generation time.
export const phraseSet=(title,kind,setup,phraseIds,grammarIds,questions)=>({title,kind,setup,phraseIds,grammarIds,questions});
export const set=(unit,mainReading,b,c)=>({book:2,format:'set',unit,main:mainReading,b,c});
