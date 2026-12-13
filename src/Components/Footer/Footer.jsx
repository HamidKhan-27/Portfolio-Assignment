import "./Footer.css";
function Footer() {
  return (
    <>
      <section className="footer" id="footer">
        <div className="footer-container">
          <h2>Hamid Khan</h2>
          <p>Aspiring Frontend Developer | Learning and Building</p>
          <div className="footer-links">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#footer">Contact</a>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Hamid Khan. All Rights Reserved.</p>
          </div>
        </div>
      </section>
    </>
  );
}
export default Footer;
