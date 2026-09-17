
import { useRef } from "react";
import Heading from "../components/Heading";
import '../styles/homePageStyle.css'
import { useNavigate } from "react-router";
export default function JoinPage(){
    const roomId = localStorage.getItem("roomId")
    const language = localStorage.getItem("language")
    const userNameRef = useRef<HTMLInputElement>(null)
    const navigate = useNavigate()
    function joinRoom(){
        if(userNameRef.current?.value){
            localStorage.setItem("userName", userNameRef.current.value)
        }
        else{
            alert('Some fields are missing')
            return
        }
        navigate(`/join/${roomId}/lang/${language}`)  
    }
    return(
        <div>
            <Heading />
            <div className='intent-box'>
                <input ref={userNameRef} type="text" id="room-id" placeholder="Enter Your Display Name" />
                <button className="btn" onClick={joinRoom}>Submit</button>
            </div>
        </div>
    )
}