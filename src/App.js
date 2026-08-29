
import './App.css';
import Add from './components/add';
import Header from './components/header';
import React from 'react';
import Watched from './components/watched';
import Watchlist from './components/watchlist';
import {BrowserRouter as Router , Routes, Route} from "react-router-dom" 
import ContextProvider from './components/context/globalcontext';

function App() {
  return (
    <>
    <Router>
      <ContextProvider>
 <Header />
 <Routes>

<Route path="/" element={<Watchlist/>}></Route>
<Route path="/watched" element={<Watched/>}></Route>
<Route path="/add" element={<Add/>}></Route>








 </Routes>









</ContextProvider>
    </Router>
   

    </>
  );
}

export default App;
