import React, { useEffect, useState } from 'react';
import { getBookStats } from '../services/bookService';
import { IconBook, IconWarning } from './Icons';

const BookDetailModal = ({ isOpen, onClose, lang, t }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      getBookStats().then(data => {
        setStats(data);
        setLoading(false);
      }).catch(err => {
        console.error(err);
        setLoading(false);
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, backdropFilter: 'blur(4px)'
    }}>
      <div className="modal-card" onClick={e => e.stopPropagation()} style={{
        background: '#fff', borderRadius: '12px', padding: '24px',
        width: '500px', maxWidth: '90vw', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        maxHeight: '90vh', overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>
            {lang === 'vi' ? 'Thống kê kho sách' : 'Book Inventory Stats'}
          </h2>
          <button onClick={onClose} style={{
            background: 'transparent', border: 'none', fontSize: '1.5rem',
            cursor: 'pointer', color: '#64748b'
          }}>&times;</button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#64748b' }}>
            {lang === 'vi' ? 'Đang tải dữ liệu...' : 'Loading...'}
          </div>
        ) : stats ? (
          <>
            <div style={{
              display: 'flex', gap: '16px', marginBottom: '24px',
              padding: '16px', background: '#f8fafc', borderRadius: '8px'
            }}>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '4px' }}>
                  {lang === 'vi' ? 'Tổng đầu sách' : 'Total Titles'}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f52d6' }}>
                  {stats.totalBooks}
                </div>
              </div>
              <div style={{ flex: 1, textAlign: 'center', borderLeft: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '4px' }}>
                  {lang === 'vi' ? 'Tổng còn lại' : 'Total in Stock'}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>
                  {stats.byGenre.reduce((sum, g) => sum + g.inStock, 0)}
                </div>
              </div>
              <div style={{ flex: 1, textAlign: 'center', borderLeft: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '4px' }}>
                  {lang === 'vi' ? 'Đã mượn' : 'Borrowed'}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f59e0b' }}>
                  {stats.byGenre.reduce((sum, g) => sum + (g.total - g.inStock), 0)}
                </div>
              </div>
            </div>

            <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#334155', marginBottom: '12px' }}>
              {lang === 'vi' ? 'Phân loại theo thể loại' : 'By Genre'}
            </h3>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden', marginBottom: '24px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <thead style={{ background: '#f1f5f9' }}>
                  <tr>
                    <th style={{ padding: '10px 12px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>{lang === 'vi' ? 'Thể loại' : 'Genre'}</th>
                    <th style={{ padding: '10px 12px', textAlign: 'right', color: '#475569', fontWeight: '600' }}>{lang === 'vi' ? 'Đầu sách' : 'Titles'}</th>
                    <th style={{ padding: '10px 12px', textAlign: 'right', color: '#475569', fontWeight: '600' }}>{lang === 'vi' ? 'Trong kho' : 'In Stock'}</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.byGenre.map((g, i) => (
                    <tr key={i} style={{ borderTop: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '10px 12px', color: '#0f172a' }}>{lang === 'vi' ? g.nameVi : g.nameEn}</td>
                      <td style={{ padding: '10px 12px', textAlign: 'right', color: '#0f172a' }}>{g.count}</td>
                      <td style={{ padding: '10px 12px', textAlign: 'right', color: '#0f172a' }}>
                        {g.inStock} / {g.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {stats.outOfStock && stats.outOfStock.length > 0 && (
              <>
                <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#f43f5e', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <IconWarning style={{ width: '16px', height: '16px' }} />
                  {lang === 'vi' ? 'Sách đã hết trong kho' : 'Out of Stock Titles'}
                </h3>
                <ul style={{ margin: 0, paddingLeft: '20px', color: '#475569', fontSize: '0.9rem', lineHeight: '1.6' }}>
                  {stats.outOfStock.map((b, i) => (
                    <li key={i}>{lang === 'vi' ? b.titleVi : b.titleEn} <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>({b.isbn})</span></li>
                  ))}
                </ul>
              </>
            )}
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#f43f5e' }}>
            {lang === 'vi' ? 'Lỗi tải dữ liệu' : 'Error loading data'}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookDetailModal;
