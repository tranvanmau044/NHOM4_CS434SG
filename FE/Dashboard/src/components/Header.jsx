import React from 'react';
import { IconSearch, IconBell, IconHelp, IconGlobe } from './Icons';

const Header = ({ lang, toggleLanguage, t, isLogPage = false }) => {
  return (
    <header className={`global-header ${isLogPage ? 'log-header' : ''}`}>
      {isLogPage ? (
        <div className="header-left search-container">
          <IconSearch className="search-icon" />
          <input type="text" placeholder={t.searchPlaceholder} className="header-search-input" />
        </div>
      ) : (
        <div className="header-left">
          <span className="library-logo-text">{t.logo}</span>
        </div>
      )}

      <div className="header-right">
        {isLogPage ? (
          <>
            <button className="lang-toggle-btn-small" onClick={toggleLanguage}>
              <span>{lang === "vi" ? "EN" : "VI"}</span>
            </button>
            <div className="header-icon-wrapper">
              <IconBell className="header-icon" />
            </div>
            <div className="header-icon-wrapper">
              <IconHelp className="header-icon" />
            </div>
          </>
        ) : (
          <>
            <div className="header-link" onClick={toggleLanguage} style={{ cursor: 'pointer', userSelect: 'none' }}>
              <IconGlobe className="header-icon" />
              <span>{lang === "vi" ? "Vietnamese" : "English"}</span>
            </div>
            <div className="header-link">
              <IconHelp className="header-icon" />
              <span>{t.help}</span>
            </div>
          </>
        )}
        <span className="header-divider">|</span>
        <div className="user-profile-header">
          <img src="/avatar.jpg" alt="User profile" className="user-avatar" />
          {isLogPage && <span className="user-role-text">{t.librarian}</span>}
        </div>
      </div>
    </header>
  );
};

export default Header;
