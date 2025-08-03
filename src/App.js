import logo from './logo.svg';
import { BrowserRouter, Router,Routes, Route } from 'react-router';
import Chosen from './pages/chosen';
import './App.css';

function App() {
  return (
     <BrowserRouter >
     <Routes>
      <Route path="/" element={<Chosen/>} />
      <Route path="/Chosen" element={<Chosen/>} />
     </Routes>
     </BrowserRouter>



  );
}

export default App;
