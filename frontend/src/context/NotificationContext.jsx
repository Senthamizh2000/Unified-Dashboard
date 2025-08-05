import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = async () => {
    try {
      // Mock notifications - in real implementation, this would call an API
      const mockNotifications = [
        {
          id: 1,
          type: 'mention',
          title: 'You were mentioned in Teams',
          message: 'Sarah Johnson mentioned you in Project Alpha Discussion',
          timestamp: '2024-08-04T02:07:00',
          isRead: false,
          source: 'teams',
          sourceId: 'teams-1'
        },
        {
          id: 2,
          type: 'jira',
          title: 'New JIRA ticket assigned',
          message: 'PROJ-123: Database Optimization Issue assigned to you',
          timestamp: '2024-08-04T01:30:00',
          isRead: false,
          source: 'jira',
          sourceId: 'jira-1'
        },
        {
          id: 3,
          type: 'outlook',
          title: 'New email from Lisa Wang',
          message: 'Weekly Team Update - Budget approval needed',
          timestamp: '2024-08-04T00:45:00',
          isRead: true,
          source: 'outlook',
          sourceId: 'outlook-1'
        },
        {
          id: 4,
          type: 'task',
          title: 'Task status updated',
          message: 'Database optimization task marked as completed',
          timestamp: '2024-08-03T22:15:00',
          isRead: true,
          source: 'tasks',
          sourceId: 'task-1'
        },
        {
          id: 5,
          type: 'poll',
          title: 'New poll created',
          message: 'Team lunch preference poll is now active',
          timestamp: '2024-08-03T21:30:00',
          isRead: false,
          source: 'polls',
          sourceId: 'poll-1'
        },
        {
          id: 6,
          type: 'task',
          title: 'New task assigned',
          message: 'UI Bug Fix task has been assigned to you',
          timestamp: '2024-08-03T20:30:00',
          isRead: false,
          source: 'tasks',
          sourceId: 'task-2'
        },
        {
          id: 7,
          type: 'mention',
          title: 'You were mentioned in JIRA',
          message: 'Mike Chen mentioned you in PROJ-124: UI Bug Fix',
          timestamp: '2024-08-03T19:45:00',
          isRead: false,
          source: 'jira',
          sourceId: 'jira-2'
        }
      ];

      setNotifications(mockNotifications);
      setUnreadCount(mockNotifications.filter(n => !n.isRead).length);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, isRead: true }
          : notification
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    );
    setUnreadCount(0);
  };

  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      isRead: false,
      ...notification
    };
    
    setNotifications(prev => [newNotification, ...prev]);
    setUnreadCount(prev => prev + 1);
  };

  // Poll for new notifications every 10 seconds
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  const value = {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    addNotification,
    fetchNotifications
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}; 