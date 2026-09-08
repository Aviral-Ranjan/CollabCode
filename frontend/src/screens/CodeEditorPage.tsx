import Button from "../components/Button";
import MonacoEditor from "../components/MonacoEditor";
import { io } from 'socket.io-client'
import '../styles/codeEditorPageStyle.css'
import { useParams } from "react-router";
const socket = io('http://localhost:3000')

export default function CodeEditorPage(){
    const params = useParams()
    socket.on('connect', ()=>{
        console.log('Connected to Server');
    })
    socket.emit('join_room', { roomId: `${params.roomId}`, userName: `${localStorage.getItem('userName')}` });
    return(
        <div className="editor-page">
            <div className="users-section">
                <div className="users">
                    <div>User-1</div>
                </div>
                
                <div><Button text="Share" /></div>
            </div>
            <div className="code-editor"><MonacoEditor /></div>
        </div>
    )
}