import { BrowserRouter, Routes, Route } from "react-router"
import HomePage from "./screens/HomePage"
import CodeEditorPage from "./screens/CodeEditorPage"
import RootLayout from "./components/RootLayout"
import JoinPage from "./screens/JoinPage"
import CreateRoomPage from "./screens/CreateRoomPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="create" element={<CreateRoomPage />} />
          <Route path="join" element={<JoinPage />} />
          <Route path="join/:roomId/lang/:langauge" element={<CodeEditorPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
