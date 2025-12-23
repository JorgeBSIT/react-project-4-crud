import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Home"
import Create from "./Create"
import Read from "./Read"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/create' element={<Create />}></Route>
        <Route path='/read/:id' element={<Read />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
