
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login'; 
import './index.css';

import SignIn from './pages/SignIn';
import ShoppingCart from './pages/ShoppingCart';
import ShoppingInfo from './pages/ShoppingInfo';

function App() {
  return (
    <Router>
      <Navbar />
    
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/signin" element={<SignIn/>}/>
        <Route path='/shoppingcart' element={<ShoppingCart/>}/>
        <Route path='/shoppinginfo' element={<ShoppingInfo/>}/>
      </Routes>
    </Router>
  );
}

export default App;
