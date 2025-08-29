import { BrowserRouter, Routes, Route} from "react-router-dom"
import Nav from "./components/Nav"
import Home from "./routes/Home" 
import Error from "./routes/Error" 
import Cliente from "./routes/Cliente" 
import Footer from "./components/Footer" 


function App() {
 
  return (
    //Habilita a navegação por rotas na aplicação
    <BrowserRouter>


    <Nav/>
    <main>
      <Routes>
        <Route path="*" element={<Error/>}/>
        <Route path="*" element={<Home/>}/>
        <Route path="*" element={<Cliente/>}/>


      </Routes >
    </main>



    </BrowserRouter>
  )
}
 
export default App