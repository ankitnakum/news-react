import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './Common/Header';
import Footer from './Common/Footer';
import Home from './Pages/Home';
import Catagory from './Pages/Catagory';
import Singalpage from './Pages/Singalpage';
import Contact from './Pages/Contact';
import News from './Pages/News';
import About from './Pages/About';



function App() {

  return (
   <>
   <BrowserRouter>
   <Header/>
   <Routes>

      <Route path='/' element={<Home/>} />
      <Route path='/catagory' element={<Catagory/>} />
      <Route path='/catagory/:type' element={<Catagory/>} />
      <Route path='/single/:article_id' element={<Singalpage/>} />
      <Route path='/news' element={<News/>} />
        <Route path='/about' element={<About/>} />
      <Route path='/contact' element={<Contact/>} />
     
    </Routes>
    <Footer/>
    </BrowserRouter>
   
   </>
  );
}

export default App;
