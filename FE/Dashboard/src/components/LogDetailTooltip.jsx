import React, { useState, useEffect, useRef } from 'react';

// ─── Mock pools (seed by record id) ──────────────────────────────────────────
const IP_POOL = [
  "192.168.1.10", "192.168.1.25", "10.0.0.5", "172.16.0.33",
  "192.168.2.14", "10.10.1.7", "192.168.0.101", "10.0.1.88",
];

const DEVICE_POOL = [
  "Chrome 125 – Windows 11",
  "Firefox 126 – Windows 10",
  "Safari 17 – macOS Sonoma",
  "Chrome 124 – Ubuntu 22.04",
  "Edge 124 – Windows 11",
  "Chrome 125 – Android 14",
  "Safari 17 – iOS 17",
  "Firefox 125 – Windows 10",
];

const ACTION_LABEL = {
  vi: {
    borrow:   "Mượn sách",
    return:   "Trả sách",
    update:   "Cập nhật kho sách",
    register: "Đăng ký thành viên",
  },
  en: {
    borrow:   "Borrow book",
    return:   "Return book",
    update:   "Update inventory",
    register: "Member registration",
  },
};

const STATUS_BADGE = {
  success: { vi: "Thành công",   en: "Success",    color: "#10b981" },
  done:    { vi: "Hoàn tất",     en: "Done",       color: "#3b82f6" },
  fine:    { vi: "Phạt trễ hạn", en: "Fine issued", color: "#f59e0b" },
};

function buildObject(rec, lang) {
  if (rec.type === "register") {
    return lang === "vi" ? `Thành viên "${rec.name}"` : `Member "${rec.name}"`;
  }
  if (rec.type === "update") {
    return lang === "vi" ? "Kho sách" : "Book inventory";
  }
  const title = lang === "vi" ? rec.detailsVi : rec.detailsEn;
  return lang === "vi" ? `Sách "${title}"` : `Book "${title}"`;
}

function buildContent(rec, lang) {
  if (rec.type === "borrow") {
    return lang === "vi"
      ? `Mượn thành công${rec.detailsSubVi ? " — " + rec.detailsSubVi : ""}`
      : `Successfully borrowed${rec.detailsSubEn ? " — " + rec.detailsSubEn : ""}`;
  }
  if (rec.type === "return") {
    if (rec.status === "fine") {
      return lang === "vi"
        ? "Trả sách trễ hạn — phát sinh tiền phạt"
        : "Overdue return — fine issued";
    }
    return lang === "vi" ? "Trả sách đúng hạn" : "Returned on time";
  }
  if (rec.type === "update") {
    return lang === "vi"
      ? (rec.detailsVi || "Cập nhật thông tin kho sách")
      : (rec.detailsEn || "Updated inventory information");
  }
  if (rec.type === "register") {
    return lang === "vi"
      ? `Tạo thẻ thư viện mới — ${rec.entityIdVi}`
      : `Created new library card — ${rec.entityIdEn}`;
  }
  return lang === "vi" ? rec.detailsVi : rec.detailsEn;
}

function getNow() {
  const now = new Date();
  const dd  = String(now.getDate()).padStart(2, "0");
  const mm  = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  const hh  = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  const sec = String(now.getSeconds()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} ${hh}:${min}:${sec}`;
}

const TooltipRow = ({ label, value, valueStyle = {} }) => (
  <div className="log-tooltip-row">
    <span className="log-tooltip-label">{label}</span>
    <span className="log-tooltip-value" style={valueStyle}>{value}</span>
  </div>
);

// ─── Main component ───────────────────────────────────────────────────────────
const LogDetailTooltip = ({ rec, lang, children }) => {
  const [visible, setVisible] = useState(false);
  const [pos, setPos]         = useState({ bottom: "calc(100% + 10px)", top: "auto", left: "50%", transform: "translateX(-50%)" });
  const [nowStr, setNowStr]   = useState(getNow());
  const triggerRef = useRef(null);
  const tooltipRef = useRef(null);

  // Cập nhật đồng hồ thực từng giây
  useEffect(() => {
    const interval = setInterval(() => setNowStr(getNow()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Close when clicking outside
  useEffect(() => {
    if (!visible) return;
    const handleOutside = (e) => {
      if (
        triggerRef.current && !triggerRef.current.contains(e.target) &&
        tooltipRef.current && !tooltipRef.current.contains(e.target)
      ) {
        setVisible(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [visible]);

  const TOOLTIP_ESTIMATED_HEIGHT = 270; // px — chiều cao ước tính của tooltip

  const handleClick = (e) => {
    e.stopPropagation();
    const next = !visible;

    if (next && triggerRef.current) {
      // Tính ngay từ trước khi render tooltip — dùng vị trí trigger trên màn hình
      const trigRect   = triggerRef.current.getBoundingClientRect();
      const spaceAbove = trigRect.top;          // khoảng trống phía trên trigger
      const spaceBelow = window.innerHeight - trigRect.bottom; // phía dưới

      if (spaceAbove >= TOOLTIP_ESTIMATED_HEIGHT + 16) {
        // Đủ chỗ phía trên → hiện lên trên
        setPos({ bottom: "calc(100% + 10px)", top: "auto", left: "50%", transform: "translateX(-50%)" });
      } else {
        // Không đủ chỗ phía trên (các dòng đầu) → hiện xuống dưới
        setPos({ top: "calc(100% + 10px)", bottom: "auto", left: "50%", transform: "translateX(-50%)" });
      }
    }

    setVisible(next);
  };

  const id     = rec.id || 1;
  const ip     = IP_POOL[id % IP_POOL.length];
  const device = DEVICE_POOL[id % DEVICE_POOL.length];
  const action = ACTION_LABEL[lang]?.[rec.type] || rec.typeNameVi;
  const object  = buildObject(rec, lang);
  const content = buildContent(rec, lang);
  const statusMeta = STATUS_BADGE[rec.status] || STATUS_BADGE.success;

  const labels = lang === "vi"
    ? { time: "Thời gian", user: "Người dùng", action: "Hành động", object: "Đối tượng", content: "Nội dung", status: "Trạng thái", ip: "Địa chỉ IP", device: "Thiết bị" }
    : { time: "Timestamp", user: "User",       action: "Action",     object: "Target",     content: "Details",  status: "Status",     ip: "IP Address",  device: "Device" };

  return (
    <div className="log-tooltip-trigger" ref={triggerRef}>
      {/* Clickable icon wrapper */}
      <div
        className={`info-icon-btn ${visible ? "active" : ""}`}
        onClick={handleClick}
        title={lang === "vi" ? "Xem chi tiết" : "View details"}
      >
        {children}
      </div>

      {/* Tooltip panel */}
      {visible && (
        <div
          className="log-detail-tooltip"
          ref={tooltipRef}
          style={pos}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="log-tooltip-header">
            <span className="log-tooltip-title">
              {lang === "vi" ? "Chi tiết hoạt động" : "Activity Detail"}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span className="log-tooltip-status-badge" style={{ background: statusMeta.color }}>
                {statusMeta[lang]}
              </span>
              {/* Close button */}
              <button className="log-tooltip-close" onClick={() => setVisible(false)}>✕</button>
            </div>
          </div>

          <div className="log-tooltip-divider" />

          <TooltipRow label={labels.time}    value={nowStr} />
          <TooltipRow label={labels.user}    value={rec.name} />
          <TooltipRow label={labels.action}  value={action}  valueStyle={{ color: "#818cf8", fontWeight: 700 }} />
          <TooltipRow label={labels.object}  value={object} />
          <TooltipRow label={labels.content} value={content} />

          <div className="log-tooltip-divider" />

          <TooltipRow label={labels.ip}     value={ip}     valueStyle={{ fontFamily: "monospace", color: "#38bdf8" }} />
          <TooltipRow label={labels.device} value={device} valueStyle={{ color: "#94a3b8" }} />

          {/* Arrow */}
          <div className={`log-tooltip-arrow ${pos.top === "auto" ? "arrow-bottom" : "arrow-top"}`} />
        </div>
      )}
    </div>
  );
};

export default LogDetailTooltip;
