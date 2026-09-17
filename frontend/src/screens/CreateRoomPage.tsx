import { useRef, useState } from "react";
import Heading from "../components/Heading";
import '../styles/homePageStyle.css'
import axios from "axios";
import { useNavigate } from "react-router";
export default function CreateRoomPage(){
    const navigate = useNavigate()
    const userNameRef = useRef<HTMLInputElement>(null)
    const [language, setLanguage] = useState(null)
    function handleLanguageChange(e){
        setLanguage(e.target.value)
    }
    const languages = [{langauge: 'html'}, {langauge: 'javascript'}, {langauge: 'typescript'}, {langauge: 'java'}, {langauge: 'python'}, {langauge: 'c'}, {langauge: 'cpp'}, {langauge: 'ruby'}, {langauge: 'golang'}]
    
    async function createRoom(){
        if(language && userNameRef.current?.value){
            localStorage.setItem('language', language)
            localStorage.setItem('userName', userNameRef.current.value)

            const response = await axios.post("http://localhost:3000/create",{
                language: language
            })
            if(response.status === 200){
                const roomId = response.data.roomId
                localStorage.setItem("roomId", roomId)
                navigate(`/join/${roomId}/lang/${language}`)
            }
        }
        else{
            alert("One or more fields are missing")
        }
    }

    return(
        <div>
            <Heading />
            <div className='intent-box'>
                <input ref={userNameRef} type="text" id="room-id" placeholder="Enter Your Display Name" />
                <select onChange={handleLanguageChange} id="language-selector">
                    {languages.map((language)=>{
                        return(
                        <option key= {language.langauge} value={language.langauge}>{language.langauge}</option>
                        )
                    })}
                </select>
                <button onClick={createRoom} className="btn">Create</button>
            </div>
        </div>
    )
}