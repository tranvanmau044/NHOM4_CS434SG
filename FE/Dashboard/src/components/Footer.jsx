import React from 'react';

const Footer = ({ t }) => {
  return (
    <footer className="global-footer">
      <div className="footer-left">
        <span className="footer-library-text">{t.logo}</span>
        <span className="footer-copyright-text">© 2026 Admin Panel v2.4.5</span>
      </div>
      <div className="footer-right">
        <a href="#" className="footer-link-item">{t.privacy}</a>
        <span className="footer-separator">|</span>
        <a href="#" className="footer-link-item">{t.terms}</a>
        <span className="footer-separator">|</span>
        <a href="#" className="footer-link-item">{t.support}</a>
      </div>
    </footer>
  );
};

export default Footer;
