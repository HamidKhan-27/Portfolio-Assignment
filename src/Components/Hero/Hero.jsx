import heroImage from "./hero-image.png";
import "./Hero.css";
function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p>Hi, I am</p>
        <h1>Hamid Khan</h1>
        <h2>Frontend Developer</h2>
        <p>
          I create clean and reposive websites using mordern web tecnologies.
        </p>

        <button
          onClick={() => {
            document.getElementById("contact").scrollIntoView({
              behavior: "smooth",
            });
          }}
        >
          Contact Me
        </button>
      </div>
      <div className="hero-image">
        <img src={heroImage} alt="Developer illustration" />
      </div>
    </section>
  );
}

export default Hero;
