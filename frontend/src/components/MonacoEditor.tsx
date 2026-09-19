import { Editor } from "@monaco-editor/react"
import { useEffect, useState } from "react"

export default function MonacoEditor({ socketRef }){
    const [code, setCode] = useState('// write here...')
    const file = localStorage.getItem("language")!   
    const roomId = localStorage.getItem("roomId")!

    useEffect(()=>{
        socketRef.current?.on('code', (msg)=>{
            console.log("We are even reaching here lol " + msg)
            setCode(msg)    
        })
    },[socketRef])
    
    function handleEditorChange(value){
        setCode(value)
        socketRef.current?.emit('code_change', {roomId: `${roomId}`, msg: `${code}`})
    }
    return(
        <>
        <Editor onChange={handleEditorChange} width="75vw" height="85vh" theme="vs-dark" language={file} value={code} />
        </>
    )
}