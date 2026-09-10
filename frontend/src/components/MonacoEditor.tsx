import { Editor } from "@monaco-editor/react"
import { useState } from "react"

export default function MonacoEditor(){
    const files = {
        'index.js': {
            name: 'script.js',
            language: 'javascript',
            value: 'someJSCodeExample',
        },
        'index.css': {
            name: 'style.css',
            language: 'css',
            value: 'someCSSCodeExample',
        },
        'index.html': {
            name: 'index.html',
            language: 'html',
            value: 'someHTMLCodeExample',
        },
    };
    const [fileName, setFileName] = useState('index.js')    
    const file = files[fileName];
    console.log(file)
    function handleEditorChange(){
        socket
    }
    return(
        <>
        <Editor onChange={handleEditorChange} width="75vw" height="85vh" theme="vs-dark" language={file.language} value={file.value} />
        </>
    )
}