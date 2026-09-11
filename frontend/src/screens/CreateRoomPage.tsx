import { useRef, useState } from "react";
import Heading from "../components/Heading";
import '../styles/homePageStyle.css'

export default function CreateRoomPage(){
    const userNameRef = useRef<HTMLInputElement>(null)
    const [language, setLanguage] = useState(null)
    function handleLanguageChange(e){
        setLanguage(e.target.value)
    }
    const languages = [{langauge: 'html'}, {langauge: 'javascript'}, {langauge: 'typescript'}, {langauge: 'java'}, {langauge: 'python'}, {langauge: 'c'}, {langauge: 'cpp'}, {langauge: 'ruby'}, {langauge: 'golang'}]
    
    function createRoom(){
        if(language && userNameRef.current?.value){
            localStorage.setItem('language', language)
            localStorage.setItem('userName', userNameRef.current.value)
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