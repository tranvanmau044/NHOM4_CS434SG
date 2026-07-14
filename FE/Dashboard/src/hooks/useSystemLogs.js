import { useState, useEffect, useCallback } from 'react';
import { getLogs } from '../services/logService';

export const useSystemLogs = () => {
  const [activePage, setActivePage] = useState(1);
  const [filterType, setFilterType] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const [records, setRecords] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(54);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);
  const [todaysTxn, setTodaysTxn] = useState(16);

  const ITEMS_PER_PAGE = 15;

  const fetchLogs = useCallback((isPolling = false) => {
    if (!isPolling) setLoading(true);
    setApiError(null);
    getLogs({ page: activePage, size: ITEMS_PER_PAGE, type: filterType, search })
      .then((data) => {
        setRecords(data.content || []);
        setTotalItems(data.totalItems || 0);
        setTotalPages(data.totalPages || 30);
        if (activePage === 1 && !filterType && !search) {
          setTodaysTxn(data.totalItems >= 16 ? 16 : data.totalItems);
        }
        if (!isPolling) setLoading(false);
      })
      .catch((err) => {
        setApiError(err.message);
        if (!isPolling) setLoading(false);
      });
  }, [activePage, filterType, search]);

  useEffect(() => { 
    fetchLogs(); 
    
    // Real-time polling cho trang 1-4
    let intervalId;
    if (activePage >= 1 && activePage <= 4) {
      intervalId = setInterval(() => {
        fetchLogs(true); // true = isPolling để không bị nháy loading
      }, 3000); // 3 giây cập nhật một lần
    }
    
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [fetchLogs, activePage]);

  const applyFilter = () => {
    setSearch(searchInput);
    setActivePage(1);
  };

  return {
    activePage, setActivePage,
    filterType, setFilterType,
    searchInput, setSearchInput,
    search, setSearch,
    records,
    totalItems,
    totalPages,
    loading,
    apiError,
    todaysTxn,
    ITEMS_PER_PAGE,
    applyFilter,
    fetchLogs
  };
};
