import React from "react";
import "./home.css";
import heroImg from "../../assets/heroImg.png";
import aboutworkImg from "../../assets/aboutImg.png";
import {
  FaPen,
  FaPenNib,
  FaBullhorn,
  FaPalette,
  FaHeadset,
  FaGem,
} from "react-icons/fa";
import {
  FaLightbulb,
  FaEnvelope,
  FaSlidersH,
  FaCheckCircle,
} from "react-icons/fa";
import showcaseImg1 from "../../assets/recent.png";
import showcaseImg2 from "../../assets/recent2.png";
import showcaseImg3 from "../../assets/recent3.png";
import showcaseImg4 from "../../assets/recent4.png";
import user from "../../assets/user.png";
const Home = () => {
  return (
    <div className="home-page">
      {/* hero section start */}
      <section className="hero-section">
        <div className="hero-left">
          <h1 className="hero-title">
            Ready to take your <br />
            <span className="hero-span">Business Growth</span> <br />
            to the next level?
          </h1>
          <p className="hero-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit- et ut massa
            libero egestas malesuada viverra gravida libero cursus nulla leo
            pulvinar.
          </p>
          <button className="hero-btn">
            <span className="hero-btn-icon">&#10095;</span>
            Start your Free Trial
          </button>
        </div>

        <div className="hero-right">
          <div className="hero-background">
            <div className="hero-bg">
              <img src={heroImg} alt="Hero" className="hero-img" />
            </div>
          </div>
        </div>
      </section>
      {/* hero section end */}
{/* Service section start */}
      <section className="services-section">
        <div className="services-header">
          <h4 className="services-title1">Our Services</h4>
          <h2 className="services-title">
            High-impact services <br /> for your business
          </h2>
        </div>

        <div className="services-box">
          <div className="services-card">
            <div className="service-icon">
              <FaPen />
            </div>
            <h3 className="card-title">Content Marketing</h3>
            <p className="card-desc">
              Our team creates engaging and shareable content that resonates
              with your audience, drives organic traffic.
            </p>
          </div>

          <div className="services-card">
            <div className="service-icon">
              <FaPenNib />
            </div>
            <h3 className="card-title">Graphic Design</h3>
            <p className="card-desc">
              Unlock the power of visual storytelling with our expert graphic
              design services tailored to elevate your brand and captivate.
            </p>
          </div>

          <div className="services-card">
            <div className="service-icon">
              <FaBullhorn />
            </div>
            <h3 className="card-title">Digital Marketing</h3>
            <p className="card-desc">
              Elevate your brand's online presence with our data-driven digital
              marketing strategies. From SEO and content marketing.
            </p>
          </div>

          <div className="services-card">
            <div className="service-icon">
              <FaPalette />
            </div>
            <h3 className="card-title">Web Design</h3>
            <p className="card-desc">
              We specialize in creating visually stunning, user-friendly
              websites that align with your brand identity and deliver an
              exceptional.
            </p>
          </div>

          <div className="services-card">
            <div className="service-icon">
              <FaHeadset />
            </div>
            <h3 className="card-title">IT Consulting</h3>
            <p className="card-desc">
              IT consulting, or information technology consulting, refers to the
              practice of providing advisory and implementation services.
            </p>
          </div>

          <div className="services-card">
            <div className="service-icon">
              <FaGem />
            </div>
            <h3 className="card-title">Brand Identity</h3>
            <p className="card-desc">
              It involves creating a unique and recognizable identity that sets
              the brand apart from competitors and resonates with the target
              audience.
            </p>
          </div>
        </div>
      </section>
      {/* Service section end */}
{/* about section start */}
      <section className="aboutwork-section">
        <div className="aboutwork-left">
          <div className="aboutwork-img">
            <img
              src={aboutworkImg}
              alt="About Team"
              className="aboutwork-main-img"
            />
          </div>
        </div>

        <div className="aboutwork-right">
          <span className="about-spanchik">About us</span>
          <h2 className="aboutwork-title">
            The core mission <br /> behind all our <br /> work
          </h2>
          <p className="aboutwork-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit metus ut
            tortor purus tincidunt sed lectus ut eros, turpis tincidunt id.
          </p>

          <div className="statistic">
            <div className="stat-item">
              <span className="statistic-330">330 +</span>
              <p className="statistic-p">Companies helped</p>
            </div>
            <div className="stat-item">
              <span className="statistic-230">230 +</span>
              <p className="statistic-p">Revenue generated</p>
            </div>
          </div>

          <button className="aboutwork-btn">
            <span className="btn-icon">&#10095;</span>
            Start your Free Trial
          </button>
        </div>
      </section>
      {/* about section end */}
{/* Process section start */}
      <section className="process-section">
        <div className="process-header">
          <span className="process-span">Process</span>
          <h2 className="process-title">
            Process that moves <br /> things forward
          </h2>
        </div>

        <div className="process-divs">
          <div className="process-card">
            <div className="process-card-top">
              <div className="process-icon">
                <FaLightbulb />
              </div>
              <h3 className="process-card-title">Ideate</h3>
            </div>
            <p className="process-card-desc">
              The ideation process is a crucial phase in the design process
              where creative thinking and brainstorming
            </p>
          </div>

          <div className="process-card">
            <div className="process-card-top">
              <div className="process-icon">
                <FaEnvelope />
              </div>
              <h3 className="process-card-title">Research</h3>
            </div>
            <p className="process-card-desc">
              Research is a critical component of the design process, helping
              designers understand the problem
            </p>
          </div>

          <div className="process-card">
            <div className="process-card-top">
              <div className="process-icon">
                <FaSlidersH />
              </div>
              <h3 className="process-card-title">Create</h3>
            </div>
            <p className="process-card-desc">
              Designing a process involves several key steps to ensure clarity,
              efficiency, successful implementation
            </p>
          </div>

          <div className="process-card">
            <div className="process-card-top">
              <div className="process-icon">
                <FaCheckCircle />
              </div>
              <h3 className="process-card-title">Testing</h3>
            </div>
            <p className="process-card-desc">
              Testing is a crucial phase in the design process to ensure that
              the product or system meets the specified requirements
            </p>
          </div>
        </div>
      </section>
      {/* Process Section end */}
    {/* Showcase Section end */}
      <section className="showcase-section">
        <h2 className="showcase-titles">Recent Showcase</h2>

        <div className="showcase-box">
          <div className="showcase-card">
            <img
              src={showcaseImg1}
              alt="img1"
              className="showcase-img"
            />
            <h3 className="showcase-title">Web UI design</h3>
            <p className="showcase-desc">Creative UI design</p>
          </div>

          <div className="showcase-card">
            <img
              src={showcaseImg2}
              alt="img2"
              className="showcase-img"
            />
            <h3 className="showcase-title">To design Digital Strategy</h3>
            <p className="showcase-desc">Social Media Marketing</p>
          </div>

          <div className="showcase-card">
            <img
              src={showcaseImg3}
              alt="img3"
              className="showcase-img"
            />
            <h3 className="showcase-title">UI Design</h3>
            <p className="showcase-desc">Creative Rebranding for logo</p>
          </div>

          <div className="showcase-card">
            <img
              src={showcaseImg4}
              alt="img4"
              className="showcase-img"
            />
            <h3 className="showcase-title">UI Design</h3>
            <p className="showcase-desc">Creative Rebranding for logo</p>
          </div>
        </div>
      </section>
      {/* Showcase Section end */}
      {/* Testemonial Section start */}
      <section className="testimonial-section">
        <img src={user} alt="User" />
        <h2 className="test-desc">“Be genuine in your assessment, and provide constructive feedback to benefit both potential customers and the company providing the product or service.”</h2>
        <span className="test-name">Jacqueline Miller</span>
      </section>
      {/* Testemonial Section end */}
    </div>
  );
};

export default Home;
