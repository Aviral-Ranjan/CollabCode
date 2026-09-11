
import { useRef } from "react";
import Heading from "../components/Heading";
import '../styles/homePageStyle.css'
export default function JoinPage(){
    const userNameRef = useRef<HTMLInputElement>(null)
    function joinRoom(){
        if(userNameRef.current?.value){
            localStorage.setItem("userName", userNameRef.current.value)
        }   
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