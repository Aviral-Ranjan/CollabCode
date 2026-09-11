
import { useRef } from "react";
import Heading from "../components/Heading";
import '../styles/homePageStyle.css'
import { Link } from "react-router";
export default function JoinPage(){
    const roomId = localStorage.getItem("roomId")
    const userNameRef = useRef<HTMLInputElement>(null)
    function joinRoom(){
        if(userNameRef.current?.value){
            localStorage.setItem("userName", userNameRef.current.value)
        }
        else{
            return
        }  
    }
    return(
        <div>
            <Heading />
            <div className='intent-box'>
                <input ref={userNameRef} type="text" id="room-id" placeholder="Enter Your Display Name" />
                <Link className="btn" to = {`/join/${roomId}`} onClick={joinRoom}>Submit</Link>
            </div>
        </div>
    )
}