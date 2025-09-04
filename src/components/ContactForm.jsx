import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = () => {
  // Estados para armazenar os valores dos inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // Função para lidar com o envio do formulário
  const handleSubmit = (event) => {
    event.preventDefault(); // Impede o recarregamento da página
    const formData = { name, email, message };
    console.log('Dados do formulário:', formData);
    // Aqui você adicionaria a lógica para enviar os dados para um servidor/API
    alert('Mensagem enviada! (Verifique o console)');
  };

  return (
    <div className="form-container">
      <h2>Say Hello</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Drop a name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Wanna hear back? Add your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <textarea
            id="message"
            name="message"
            placeholder="Say hello or drop a note..."
            rows="6"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit">
          <span>Send Message</span>
        </button>
      </form>
    </div>
  );
};

export default ContactForm;