import { useState } from "react";

export default function NotificationSystem() {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Add new notification
  const addNotification = () => {
    const newNote = {
      id: Date.now(),
      text: "New message received!",
      read: false,
    };

    // Using previous state (important)
    setNotifications(prev => [...prev, newNote]);
  };

  // Toggle notification panel
  const togglePanel = () => {
    setIsOpen(prev => !prev);
  };

  // Mark all as read
  const markAllRead = () => {
    setNotifications(prev =>
      prev.map(note => ({ ...note, read: true }))
    );
  };

  // Clear notifications
  const clearAll = () => {
    setNotifications(() => []);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div style={{ padding: 20 }}>
      <button onClick={addNotification}>
        Add Notification
      </button>

      <button onClick={togglePanel} style={{ marginLeft: 10 }}>
        Notifications ({unreadCount})
      </button>

      {isOpen && (
        <div
          style={{
            marginTop: 20,
            padding: 10,
            border: "1px solid #ccc",
            width: 250
          }}
        >
          <h3>Notifications</h3>

          <button onClick={markAllRead}>Mark all as read</button>
          <button onClick={clearAll} style={{ marginLeft: 10 }}>
            Clear all
          </button>

          <ul>
            {notifications.map(note => (
              <li key={note.id} style={{ marginTop: 10 }}>
                {note.text} {note.read ? "✓" : "•"}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}