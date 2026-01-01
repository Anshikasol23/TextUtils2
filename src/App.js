import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import About from './components/About';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
//import {
  //BrowserRouter as Router,
 // Routes,
  //Route
//} from "react-router-dom";
function App() {

  const [alert, setAlert] = useState(null); // alert is null initially
  const showAlert = (message, type) => {
    setAlert({ // alert is an object
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };
  const removeBodyClasses = () => {
    document.body.classList.remove('bg-light');
    document.body.classList.remove('bg-dark');
    document.body.classList.remove('bg-warning');
    document.body.classList.remove('bg-danger');
    document.body.classList.remove('bg-success');
    document.body.classList.remove('bg-primary');
  };
  const [mode, setMode] = useState('light'); // whether dark mode is enabled or not
  
  const toggleMode = (cls) => {
    removeBodyClasses();
    console.log(cls);
    document.body.classList.add('bg-' + cls);
    // Decide whether the selected background needs light or dark text
    const darkTextBackgrounds = ['light', 'warning'];
    if (darkTextBackgrounds.includes(cls)) {
      // light text NOT needed; keep text dark for contrast
      setMode('light');
      document.body.style.backgroundColor = '';
      showAlert(`${cls} background enabled — dark text for contrast`, 'success');
    } else {
      // backgrounds like primary, danger, success, dark need light text
      setMode('dark');
      document.body.style.backgroundColor = '';
      showAlert(`${cls} background enabled — light text for contrast`, 'success');
    }
  };

  return (<>
        <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} AboutText="About Us" />
      <Alert alert={alert} />
      <div className="container my-3">
        <About mode={mode} />
        <TextForm showAlert={showAlert} heading="Try TextUtils - Word Counter, character counter, lowercase to uppercase, uppercase to lowercase, Remove extra spaces" mode={mode} />
      </div>
  </>
   // <Router>
     //<Navbr title="TextUtils" mode={mode} toggleMode={toggleMode} AboutText="About Us" />
      //<Alert alert={alert} />
     // <div className="container my-3">
       // <Routes>
         // <Route path="/about" element={<About mode={mode} />} />
          //<Route path="/" element={<TextForm showAlert={showAlert} heading="Try TextUtils - Word Counter, character counter, lowercase to uppercase, uppercase to lowercase, Remove extra spaces" mode={mode} />} />
       // </Routes>
   //   </div>
    //</Router>
  );
}

export default App;
