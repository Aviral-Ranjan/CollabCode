import { Editor } from "@monaco-editor/react"

export default function MonacoEditor(){
    const file = localStorage.getItem("language")!   
    console.log(file)
    function handleEditorChange(){
        
    }
    return(
        <>
        <Editor onChange={handleEditorChange} width="75vw" height="85vh" theme="vs-dark" language={file} value="// write here...." />
        </>
    )
}