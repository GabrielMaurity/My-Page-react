import './App.css';
import SocialMenu from './components/Menu';
import ContactForm from './components/ContactForm';

function App() {
  return (
  <>
    <SocialMenu />
    <div className='app-header'>
      <h1 className='header-title'>Gabriel de Freitas Maurity</h1> 
      <p className='about-me-text'>Hello, i'm a frontend developer and designer.</p>    
    </div>



    <footer className='app-footer'>
      <h1 className='footer-title'>Lets Connect</h1>
      <ContactForm />
    </footer>  
  </>
    
  );
}

export default App;