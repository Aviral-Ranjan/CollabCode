import Heading from '../components/Heading'
import '../styles/homePageStyle.css'
export default function HomePage(){
   
    function validateRoomId(){
        
    }

    return(
        <>
            <Heading />
            <div className='intent-box'>
                <div className='lol'>
                    <input type="text" id="room-id" placeholder="Enter Room Id" />
                    <button className='btn' onClick={validateRoomId}>Submit</button>
                </div>
                <div style={{color: '#898989'}}>Or</div>
                <button className='btn'>Create a Room</button>
            </div>
        </>
    )
}