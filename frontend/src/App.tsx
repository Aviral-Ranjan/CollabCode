import { BrowserRouter, Routes, Route } from "react-router"
import HomePage from "./screens/HomePage"
import CodeEditorPage from "./screens/CodeEditorPage"
import RootLayout from "./components/RootLayout"
import JoinPage from "./screens/JoinPage"
import CreateRoomPage from "./screens/CreateRoomPage"
import { io } from 'socket.io-client'
const socket = io('http://localhost:4000')
function App() {
  socket.on('connect', ()=>{
    console.log('Connected to Server');
  })
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="create" element={<CreateRoomPage />} />
          <Route path="join" element={<JoinPage />} />
          <Route path="join/:roomId" element={<CodeEditorPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
