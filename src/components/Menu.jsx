// Importe os ícones que você precisa da biblioteca
import { FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import './Menu.css'; 

const SocialMenu = () => {
  return (
    <div className="social-menu-container">
      <div className="social-icons">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">
          <FaGithub className="icon" id='icon-github'/>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <FaInstagram className="icon" id='icon-instagram'/>
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
          <FaLinkedinIn className="icon" id='icon-linkedin'/>
        </a>
      </div>
      <div className="line"></div>
    </div>
  );
};

export default SocialMenu;