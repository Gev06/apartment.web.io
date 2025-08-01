import React, { useState } from 'react';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Name:', name);
    console.log('Phone:', phone);
    setIsModalOpen(false);
    setName('');
    setPhone('');
  };

  return (
    <>
      <div>
        <header className="header">
          <div className="logo">
            Новые <br />
            квартирные <br />
            решения
          </div>

          <nav className="nav">
            <a href="#home">Главная</a>
            <a href="#services">Услуги</a>
            <a href="#projects">Проекты</a>
            <a href="#contacts">Контакты</a>
            <button className="call-btn" onClick={openModal}>
              Позвонить
            </button>
          </nav>
        </header>

        <main>
          <section id="home" className="hero">
            <div className="overlay"></div>
            <div className="hero-content">
              <h1>Новые квартирные решения</h1>
              <div className="second-text">
                <p>Надежные дома для спокойной жизни</p>
              </div>
            </div>
          </section>

          <section id="services" className="parallax-section services-section">
            <div className="line-free" style={{ top: '40px', left: '60px' }}></div>

            <div className="services-card">
              <div className="image-side" />
              <div className="text-side">
                <h2>Наши услуги</h2>
                <ul>
                  <li>Ремонт под ключ</li>
                  <li>Ремонт и отделка кухни</li>
                  <li>Ремонт ванной и санузла</li>
                  <li>Создание интерьера</li>
                  <li>Настил пола</li>
                </ul>
                <button className="more-button">ПОДРОБНЕЕ</button>
              </div>
            </div>
          </section>

          <section id="projects" className="parallax-section projects-section">
            <h2>Наши проекты</h2>
          </section>

          <section id="contacts" className="parallax-section contacts-section">
            <h2>Контакты</h2>
          </section>
        </main>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
            <div className='mpdal-text'>
            <h2>Позвонить нам</h2>
            <p>Оставьте заявку, и мы вам перезвоним.</p>
            </div>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="tel"
                placeholder="Номер телефона"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <button type="submit" className="submit-btn">
                Отправить
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
