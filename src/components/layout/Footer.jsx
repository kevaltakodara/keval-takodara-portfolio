export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="brand" href="#home">
          <span className="brand-mark">K<span>.</span></span>
          <span>KEVAL TAKODARA</span>
        </a>
        <span>Designed & built with care · © {new Date().getFullYear()} Keval Takodara</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
