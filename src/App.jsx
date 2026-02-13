import React ,{useEffect}from 'react';
import './App.css';
import Home from './components/Home';

import Products from './components/Products';
import About from './components/About';
import Login from './components/Login';
import Sub from './components/Sub';
import Blog from './components/Blog';







import AOS from 'aos';
import 'aos/dist/aos.css';



import { HashRouter,Routes,Route } from 'react-router-dom';

function App() {
useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <>
      
       <HashRouter> <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Products" element={<Products/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Sub" element={<Sub/>}/>
        <Route path="/Blog" element={<Blog/>}/>
  
        
        
        
        
        </Routes></HashRouter>
    </>
  );
}

export default App;
