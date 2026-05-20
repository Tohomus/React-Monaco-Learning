import Editor,{useMonaco} from "@monaco-editor/react";
import {useEffect,useState} from "react";


export default function App(){
  const [xmlData,setXmlData]=useState("");
  const [currentDocument,setCurrentDocument]=useState("doc1");

  const documents={
    doc1: `
    <manual>
      <title>Engine Manual</title>
    </manual>`,

    doc2:`
    <manual>
      <title>Fuel System Manual</title>
    </manual>`
  }

  useEffect(()=>{
    setTimeout(()=>{
      setXmlData(documents.doc1);
    },1000);
  },[]);

  return (
    <div>
      <button onClick={()=>{
        setCurrentDocument("doc1");
        setXmlData(documents.doc1);
      }}>
        Open Document 1
      </button>

      <button onClick={()=>{
        setCurrentDocument("doc2");
        setXmlData(documents.doc2);
      }}>
        Open Document 2
      </button>

      <Editor
        height="100vh"
        language="xml"
        value={xmlData}
        onChange={(value)=>{
          setXmlData(value || "")
        }}
      />
    </div>
  )
}