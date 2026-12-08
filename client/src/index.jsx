import React from "react";
import { createRoot } from "react-dom/client"; // 👈 Import createRoot directly
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import Navbar from './components/Navbar';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import HomePage from './components/Home';
import SignUpPage from './components/SignUp';
import LoginPage from './components/Login';
import CreateRecipePage from './components/CreateRecipe';
import './styles/main.css'

const App = () => {
   
    return (
        <Router>
        <div className="">
            <Navbar/>
            <Routes>
                <Route path="/create_recipe"
             element={<CreateRecipePage/>}/>
                 <Route path="/login"
                element={<LoginPage/>}/>
                  <Route path="/signup"
              element={<SignUpPage/>}/>
                <Route path="/"
              element={<HomePage/>}/>
            </Routes>
        </div>
        </Router>
    );
};

// ✅ Modern React 18 rendering syntax:
const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);