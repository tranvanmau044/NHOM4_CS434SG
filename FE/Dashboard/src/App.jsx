import React, { useState } from 'react';
import Dashboard from "./pages/Dashboard";
import SystemLog from "./pages/SystemLog";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard"); // "dashboard" or "system-log"
  const [lang, setLang] = useState("vi"); // Share language state across pages

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const handleLanguageChange = (newLang) => {
    setLang(newLang);
  };

  return (
    <>
      {currentPage === "dashboard" ? (
        <Dashboard 
          navigateTo={handleNavigation} 
          initialLang={lang} 
          onLangChange={handleLanguageChange} 
        />
      ) : (
        <SystemLog 
          navigateTo={handleNavigation} 
          initialLang={lang} 
          onLangChange={handleLanguageChange} 
        />
      )}
    </>
  );
}

export default App;