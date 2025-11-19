import React from 'react'
import {BrowserRouter as Router,Routes, Route } from "react-router-dom";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Register from './Register';
import Login from './Login';
import Dashboard from './Dashboarder/Dashboard';
import Settings from './Dashboarder/Settings'
import Results from './Dashboarder/Results';

function App() {


  return (
    <>
   
      <Routes>
  <Route path='/' element={<Login/>}/>
 <Route path='/register' element={<Register/>}/>
 <Route path='/dashboard' element={<Dashboard/>}/>
 <Route path="/settings" element={<Settings />} />
   <Route path="/result" element={<Results />} />
      </Routes>
    </>
  )
}

export default App
