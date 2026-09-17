import { useRef } from 'react'
import Heading from '../components/Heading'
import '../styles/homePageStyle.css'
import axios from 'axios'
import { useNavigate } from 'react-router'
export default function HomePage(){
   
    const navigate = useNavigate()
    const roomIdRef = useRef<HTMLInputElement>(null)

    async function validateRoomId(){
        const roomId = roomIdRef.current?.value
        if(roomId){
            const response = await axios.post('http://localhost:3000/join', {
                roomId: roomId
            })
            if(response.status === 200){
                const language = response.data.language
                localStorage.setItem("roomId", roomId)
                localStorage.setItem("language", language)

                navigate('/join')
            }
            else{
                alert("Room with this ID does not exists!!")
            }
        }
        else{
            alert("Room ID cannot be empty")
        }
        
    }

    function createPage(){
        navigate('/create')
    }

    return(
        <>
            <Heading />
            <div className='intent-box'>
                <div className='lol'>
                    <input ref={roomIdRef} type="text" id="room-id" placeholder="Enter Room Id" />
                    <button className='btn' onClick={validateRoomId}>Submit</button>
                </div>
                <div style={{color: '#898989'}}>Or</div>
                <button onClick={createPage} className='btn'>Create a Room</button>
            </div>
        </>
    )
}