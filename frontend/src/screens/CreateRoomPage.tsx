import { useState } from "react";
import Heading from "../components/Heading";
import '../styles/homePageStyle.css'
import Button from "../components/Button";

export default function CreateRoomPage(){
    const [language, setLanguage] = useState(null)
    function handleLanguageChange(e){
        setLanguage(e.target.value)
    }
    const languages = [{langauge: 'html'}, {langauge: 'javascript'}, {langauge: 'typescript'}, {langauge: 'java'}, {langauge: 'python'}, {langauge: 'c'}, {langauge: 'cpp'}, {langauge: 'ruby'}, {langauge: 'golang'}]
    return(
        <div>
            <Heading />
            <div className='intent-box'>
                <input type="text" id="room-id" placeholder="Enter Your Display Name" />
                <select onChange={handleLanguageChange} id="language-selector">
                    {languages.map((language)=>{
                        return(
                        <option key= {language.langauge} value={language.langauge}>{language.langauge}</option>
                        )
                    })}
                </select>
                <Button text="Create" />
            </div>
        </div>
    )
}