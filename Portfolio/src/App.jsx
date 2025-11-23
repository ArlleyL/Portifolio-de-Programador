import "./App.css"
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Sobre from "./pages/Sobre"
import Skills from "./pages/Skills"
import Projetos from "./pages/Projetos"

function App() {
  return (
    <>
            <Router>
              <nav>
                <div>
                <ul>
                  <li><Link class="link" to={"/"}>Home</Link></li>
                  <li><Link class="link" to={"/Sobre"}>Sobre</Link></li>
                  <li><Link class="link" to={"/Skills"}>Skills</Link></li>
                  <li><Link class="link" to={"/Projetos"}>Projetos</Link></li>
                </ul>
                </div>
                </nav>
                <div class="container">
                <Routes>
                  <Route path="/" element={<Home/>}/>
                  <Route path="/Sobre" element={<Sobre/>}/>
                  <Route path="/Skills" element={<Skills/>}/>
                  <Route path="/Projetos" element={<Projetos/>}/>
                </Routes>
                </div>
            </Router>
    </>
  )
}
export default App