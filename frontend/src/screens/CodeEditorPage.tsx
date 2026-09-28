
import MonacoEditor from "../components/MonacoEditor";
import { io, Socket } from 'socket.io-client'
import '../styles/codeEditorPageStyle.css'
import { useEffect, useRef, useState } from "react";


export default function CodeEditorPage(){
    const socketRef = useRef<Socket>(null)
    const userName = localStorage.getItem('userName')!
    const roomId = localStorage.getItem('roomId')!
    const [isConnected, setIsConnected] = useState(false);
    useEffect(()=>{
        socketRef.current = io('http://localhost:3000')
        socketRef.current.on('connect', ()=>{
            console.log('Connected to Server');
            setIsConnected(true)
        })
        socketRef.current.emit('join_room', { roomId: `${roomId}`, userName: `${userName}` });

        return()=>{
            socketRef.current?.disconnect();
        }
    }, [])
    
    function copyFn(){
        navigator.clipboard.writeText(roomId)
    }

    return(
        <div className="editor-page">
            <div className="users-section">
                <div className="users">
                    <div>User-1</div>
                </div>
                
                <div><button onClick={copyFn} className="btn">Share</button></div>
            </div>
            {isConnected && (<div className="code-editor"><MonacoEditor socketRef={socketRef} /></div>)}
            
        </div>
    )
}