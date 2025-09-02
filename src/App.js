// src/App.js

import './App.css';
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import foto from "./assets/monkey.png";


function App() {
  return (
  <>
    <header>
      <div className='header-top'>
        <h1>Bem vindo</h1> 
        <div className='profile'>
          <img className='profile-photo' src={foto} alt='Foto de perfil' />
        </div> 
      </div>

      <ul className='social-media-list'>
        <li><a href='https://www.instagram.com/' target='blank'>Instagram <FaInstagram /></a></li>
        <li><a href='https://www.linkedin.com/in/gabriel-maurity/' target='blank'>Linkedin <FaLinkedin /></a></li>
        <li><a href='https://github.com/GabrielMaurity' target='blank'>Github <FaGithub /></a></li>
      </ul>      
    </header> 

    <main>
      <h2>Sobre mim</h2>
      <p>lorem ipsum</p>   
    </main> 
  </>
    
  );
}

export default App;