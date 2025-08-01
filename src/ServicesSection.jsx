import React from "react";
import "./ServicesSection.css";
import workersImg from "../images/workers.jpg"; // замени на свой путь

const ServicesSection = () => {
  return (
    <div className="services-container">
      <div className="image-section">
        <img src={workersImg} alt="workers" />
      </div>
      <div className="content-section">
        <h2>Наши услуги</h2>
        <ul>
          <li>Ремонт под ключ</li>
          <li>Ремонт и отделка кухни</li>
          <li>Ремонт ванной и санузла</li>
          <li>Создание интерьера</li>
          <li>Настил пола</li>
        </ul>
        <button>ПОДРОБНЕЕ</button>
      </div>
    </div>
  );
};

export default ServicesSection;
