import React from 'react';
import { IconChart, IconClock, IconBook, IconUsers, IconGear } from './Icons';

const Sidebar = ({ activeMenu, navigateTo, t, showLogSubMenu = false }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>{t.logo}</h2>
        <p>{t.kms}</p>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {/* Dashboard */}
          <li
            className={activeMenu === "dashboard" ? "active" : ""}
            onClick={() => navigateTo && navigateTo("dashboard")}
          >
            <IconChart className="menu-icon" />
            <span>{t.dashboard}</span>
          </li>

          {/* Sub-menu: Nhật ký — hiện khi click "Xem toàn bộ nhật ký" hoặc đang ở system-log */}
          {(showLogSubMenu || activeMenu === "system-log") && (
            <li
              className={`sub-menu-item ${activeMenu === "system-log" ? "active" : ""}`}
              onClick={() => navigateTo && navigateTo("system-log")}
            >
              <IconClock className="menu-icon-sm" />
              <span>{t.systemLog || "Nhật ký hệ thống"}</span>
            </li>
          )}

          {/* Các menu chính còn lại */}
          <li>
            <IconBook className="menu-icon" />
            <span>{t.catalog}</span>
          </li>
          <li>
            <IconUsers className="menu-icon" />
            <span>{t.members}</span>
          </li>
          <li>
            <IconBook className="menu-icon" />
            <span>{t.history}</span>
          </li>
          <li>
            <IconGear className="menu-icon" />
            <span>{t.settings}</span>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="contact-btn">{t.contactLib}</button>
      </div>
    </aside>
  );
};

export default Sidebar;
