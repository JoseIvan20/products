import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./view/Home"


function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} index />
      </Routes>
    </BrowserRouter>
  )
}

export default Router
