import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import DataOfficerLogin from "./pages/login/data-officer";
import AdminLogin from './pages/login/admin';
 import AdminDashboard from './pages/login/Admindashbord';
 import DataOfficerRegister from './pages/DataOfficerRegister';
 import ManageUsers from './pages/login/ManageUsers';
 import SplashScreen from './pages/SplashScreen';
// import Login from './pages/auth/Login';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/homepage" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login/data-officer" element={<DataOfficerLogin />} />
        <Route path="/login/admin" element={<AdminLogin/>} />
         <Route path="/admin/dashboard" element={<AdminDashboard/>} />
           <Route path="/data-officer-register" element={<DataOfficerRegister />} />
           <Route path="/admin/manage-users" element={<ManageUsers />} />
            <Route path="/" element={<SplashScreen />} />
        {/* <Route path="/auth/login" element={<Login />} /> */}
      </Routes>
    </Router>
  );
};

export default App;
