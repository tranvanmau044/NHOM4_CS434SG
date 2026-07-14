import React from 'react';
import { IconFilter, IconChevronDown, IconCalendar, IconUsers } from '../Icons';

const LogFilter = ({ 
  t, 
  searchInput, 
  setSearchInput, 
  filterType, 
  setFilterType, 
  setActivePage, 
  applyFilter 
}) => {
  return (
    <section className="filter-card">
      <div className="filter-group">
        <label className="filter-label">{t.filterIdTitle}</label>
        <div className="filter-input-wrapper">
          <IconUsers className="filter-icon-left" />
          <input
            type="text"
            placeholder={t.filterIdPlaceholder}
            className="filter-input"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && applyFilter()}
          />
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">{t.filterType}</label>
        <div className="filter-select-wrapper">
          <select
            className="filter-select"
            value={filterType}
            onChange={(e) => { setFilterType(e.target.value); setActivePage(1); }}
          >
            <option value="">{t.filterTypePlaceholder}</option>
            <option value="borrow">{t.borrowBook}</option>
            <option value="update">{t.updateStock}</option>
            <option value="return">{t.returnBook}</option>
            <option value="register">{t.registerNew}</option>
          </select>
          <IconChevronDown className="filter-chevron-right" />
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">{t.filterTimeRange}</label>
        <div className="filter-input-wrapper">
          <IconCalendar className="filter-icon-left" />
          <input type="text" placeholder="nn/mm/yyyy" className="filter-input" />
        </div>
      </div>

      <button className="btn-filter-apply" onClick={applyFilter}>
        <IconFilter className="action-icon" />
        <span>{t.applyFilter}</span>
      </button>
    </section>
  );
};

export default LogFilter;
