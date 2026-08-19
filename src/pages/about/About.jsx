import React, { useState, useEffect } from "react";
import "./about.css";
import aboutHerro from "./assets/aboutHerro.png";
import aBoost from "./assets/boost.png";
import aBoost2 from "./assets/aboutBoost.png";
import axios from "axios";

const About = () => {
  const API = "http://localhost:3000/users";
  const [users, setUsers] = useState([]);

  async function getUsers() {
    try {
      const res = await axios.get(API);
      setUsers(res.data);
    } catch (err) {
      console.log("Ma'lumot olishda xatolik:", err);
    }
  }

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      getUsers();
    } catch (err) {
      console.log("O'chirishda xatolik:", err);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>
      <section className="about-hero">
        <div className="about-hright">
          <span className="about-span">Pleasure and so read the was hope.</span>
          <h2 className="about-htitle">
            Ready to take <span>your business</span> to the next level?
          </h2>
          <p className="about-hDesc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit- et ut massa
            libero egestas malesuada viverra gravida libero cursus nulla leo
            pulvinar.
          </p>
        </div>
        <div className="about-hleft">
          <img src={aboutHerro} alt="about-hero" className="about-hero-img" />
        </div>
      </section>

      <section className="about-numbers-section">
        <div className="numbers">
          <div className="aboutnum-divs">
            <h2 className="number-title">200+</h2>
            <h3 className="aboutn-title">We’re a family</h3>
            <p className="number-desc">
              Speedily say has suitable disposal add boy. On fourth doubt miles
              of child. Exercise joy man children rejoiced.
            </p>
          </div>

          <div className="aboutnum-divs">
            <h2 className="number-title">99%</h2>
            <h3 className="aboutn-title">Graphic Design</h3>
            <p className="number-desc">
              Perceived end knowledge certainly day sweetness why cordially. Ask
              a quick six seven offer see among.
            </p>
          </div>

          <div className="aboutnum-divs">
            <h2 className="number-title">1.5M+</h2>
            <h3 className="aboutn-title">Digital Marketing</h3>
            <p className="number-desc">
              Rooms oh fully taken by worse do. Points afraid but may end law
              lasted. Was out laughter raptures returned outweigh.
            </p>
          </div>
        </div>
      </section>

      <section className="boost-business">
        <div className="right-boost">
          <span className="our-span">Our Mission</span>
          <h2 className="boost-title">Boost your with your business.</h2>
          <p className="boost-desc">
            He moonlights difficult engrossed it, sportsmen. Interested has all
            Devonshire difficulty gay assistance joy.
          </p>
          <img src={aBoost} alt="boost" className="boost-img" />
        </div>
        <div className="left-boost">
          <img src={aBoost2} alt="about-boost" />
        </div>
      </section>

      <section className="cards">

        {users &&
          users.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.avatar} alt={item.name} />
              <h2>{item.name}</h2>
              <p>Email: {item.email}</p>
              <button className="delBtn" onClick={() => deleteUser(item.id)}>
                Delete
              </button>
            </div>
          ))}
      </section>

      <section className="about-talk">
        <h2>Enough talk, let’s get to work</h2>
        <button className="talk-btn">Get In Touch</button>
      </section>
    </div>
  );

};

export default About;