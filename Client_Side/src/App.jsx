import { Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from './Components/Navbar';
import Home from "./Components/Home";
import About from "./Components/About";
import Login from './Components/login'
import Signup from "./Components/Singup";
import Edit from "./Components/Edit"






function App() {


  return (
    <>

      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/edit/:id" element={<Edit />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

        </Routes>
      </div>


    </>
  )
}

export default App
