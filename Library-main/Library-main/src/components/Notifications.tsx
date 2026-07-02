import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationsProps {
  notifications: AppNotification[];
  onDismiss: (id: string) => void;
}

export default function Notifications({ notifications, onDismiss }: NotificationsProps) {
  return (
    <div className="fixed bottom-20 right-4 md:bottom-4 md:right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 md:px-0">
      <AnimatePresence>
        {notifications.map((notif) => (
          <NotificationItem key={notif.id} notif={notif} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function NotificationItem({
  notif,
  onDismiss,
}: {
  key?: string;
  notif: AppNotification;
  onDismiss: (id: string) => void;
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(notif.id);
    }, 5500);
    return () => clearTimeout(timer);
  }, [notif.id, onDismiss]);

  const Icon = {
    success: CheckCircle,
    warning: AlertTriangle,
    error: AlertCircle,
    info: Info,
  }[notif.type];

  const bgColors = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    warning: 'bg-amber-50 border-amber-200 text-amber-900',
    error: 'bg-red-50 border-red-200 text-red-900',
    info: 'bg-sky-50 border-sky-200 text-sky-900',
  }[notif.type];

  const iconColors = {
    success: 'text-emerald-500',
    warning: 'text-amber-500',
    error: 'text-red-500',
    info: 'text-sky-500',
  }[notif.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
      className={`border p-4 rounded-xl shadow-lg flex items-start gap-3 ${bgColors}`}
    >
      <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${iconColors}`} />
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm">{notif.title}</h4>
        <p className="text-xs opacity-90 mt-1">{notif.message}</p>
        <span className="text-[10px] opacity-60 block mt-1.5">{notif.time}</span>
      </div>
      <button
        onClick={() => onDismiss(notif.id)}
        className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-black/5 rounded"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
