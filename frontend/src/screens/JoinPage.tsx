import Button from "../components/Button";
import Heading from "../components/Heading";
import '../styles/homePageStyle.css'
export default function JoinPage(){
    return(
        <div>
            <Heading />
            <div className='intent-box'>
                <input type="text" id="room-id" placeholder="Enter Your Display Name" />
                <Button text="Submit" />
            </div>
        </div>
    )
}