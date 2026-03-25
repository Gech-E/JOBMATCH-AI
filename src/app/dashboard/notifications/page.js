'use client';
import { useState } from 'react';
import { notifications } from '@/data/mockData';
import styles from './notifications.module.css';

export default function NotificationsPage() {
  const [filter, setFilter] = useState('all');
  const [notifs, setNotifs] = useState(notifications);

  const filtered = filter === 'all' ? notifs :
    filter === 'unread' ? notifs.filter(n => !n.read) :
    notifs.filter(n => n.type === filter);

  const markAllRead = () => {
    setNotifs(notifs.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifs.filter(n => !n.read).length;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Notifications</h1>
          <p className={styles.subtitle}>{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={markAllRead}>Mark all as read</button>
      </div>

      <div className={styles.filters}>
        {['all', 'unread', 'match', 'application', 'insight'].map(f => (
          <button
            key={f}
            className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className={styles.list}>
        {filtered.map(notif => (
          <div key={notif.id} className={`${styles.item} ${!notif.read ? styles.unread : ''}`}
            onClick={() => setNotifs(notifs.map(n => n.id === notif.id ? {...n, read: true} : n))}>
            <span className={styles.icon}>{notif.icon}</span>
            <div className={styles.content}>
              <h4 className={styles.notifTitle}>{notif.title}</h4>
              <p className={styles.message}>{notif.message}</p>
              <span className={styles.time}>{notif.time}</span>
            </div>
            {!notif.read && <span className={styles.dot} />}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className={styles.empty}>
            <span>🔔</span>
            <p>No notifications to show.</p>
          </div>
        )}
      </div>
    </div>
  );
}
