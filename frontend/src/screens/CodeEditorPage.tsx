
import MonacoEditor from "../components/MonacoEditor";
import { io } from 'socket.io-client'
import '../styles/codeEditorPageStyle.css'
import { useParams } from "react-router";
import { useEffect, useRef } from "react";


export default function CodeEditorPage(){
    const socketRef = useRef Socket<DefaultEventsMap, DefaultEventsMap>(null)
    useEffect(()=>{
        socketRef.current = io('http://localhost:3000')
    }, [])
    const socket = socketRef.current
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
                
                <div><button className="btn">Share</button></div>
            </div>
            <div className="code-editor"><MonacoEditor /></div>
        </div>
    )
}