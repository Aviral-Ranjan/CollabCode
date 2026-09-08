import Button from "../components/Button";
import MonacoEditor from "../components/MonacoEditor";
import { io } from 'socket.io-client'
import '../styles/codeEditorPageStyle.css'

const socket = io('http://localhost:3000')

export default function CodeEditorPage(){
    socket.on('connect', ()=>{
        console.log('Connected to Server');
    })
    return(
        <div className="editor-page">
            <div className="users-section">
                <div className="users">
                    <div>User-1</div>
                    {/* <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div>
                    <div>User-1</div> */}
                </div>
                
                <div><Button text="Share" /></div>
            </div>
            <div className="code-editor"><MonacoEditor /></div>
        </div>
    )
}