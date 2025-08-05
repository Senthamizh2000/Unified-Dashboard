import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '../context/NotificationContext';

const Notifications = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const { notifications, markAsRead, markAllAsRead } = useNotifications();
  const navigate = useNavigate();

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'mention': return '💬';
      case 'jira': return '🎫';
      case 'outlook': return '📧';
      case 'task': return '📋';
      case 'poll': return '🗳️';
      default: return '📢';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'mention': return 'text-blue-600';
      case 'jira': return 'text-orange-600';
      case 'outlook': return 'text-purple-600';
      case 'task': return 'text-green-600';
      case 'poll': return 'text-pink-600';
      default: return 'text-gray-600';
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return date.toLocaleDateString();
  };

  const handleNotificationClick = (notification) => {
    // Mark as read
    markAsRead(notification.id);

    // Navigate to the appropriate section
    switch (notification.source) {
      case 'tasks':
        navigate('/tasks');
        break;
      case 'jira':
        navigate('/integrations');
        break;
      case 'teams':
        navigate('/integrations');
        break;
      case 'outlook':
        navigate('/integrations');
        break;
      case 'polls':
        navigate('/polls');
        break;
      default:
        navigate('/');
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'unread') return !notification.isRead;
    if (activeFilter === 'mentions') return notification.type === 'mention';
    if (activeFilter === 'tasks') return notification.type === 'task';
    if (activeFilter === 'jira') return notification.type === 'jira';
    if (activeFilter === 'outlook') return notification.type === 'outlook';
    if (activeFilter === 'polls') return notification.type === 'poll';
    return true;
  });

  const filterTabs = [
    { id: 'all', label: 'All', count: notifications.length },
    { id: 'unread', label: 'Unread', count: notifications.filter(n => !n.isRead).length },
    { id: 'mentions', label: 'Mentions', count: notifications.filter(n => n.type === 'mention').length },
    { id: 'tasks', label: 'Tasks', count: notifications.filter(n => n.type === 'task').length },
    { id: 'jira', label: 'JIRA', count: notifications.filter(n => n.type === 'jira').length },
    { id: 'outlook', label: 'Outlook', count: notifications.filter(n => n.type === 'outlook').length },
    { id: 'polls', label: 'Polls', count: notifications.filter(n => n.type === 'poll').length },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600">Stay updated with all your activities</p>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={markAllAsRead}
            className="btn btn-secondary"
          >
            Mark all as read
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
              activeFilter === tab.id
                ? 'bg-blue-100 text-blue-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-lg border border-gray-200">
        {filteredNotifications.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors ${
                  !notification.isRead ? 'bg-blue-50' : ''
                }`}
                onClick={() => handleNotificationClick(notification)}
              >
                <div className="flex items-start space-x-4">
                  <span className={`text-2xl ${getNotificationColor(notification.type)}`}>
                    {getNotificationIcon(notification.type)}
                  </span>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium text-gray-900">
                        {notification.title}
                      </h3>
                      {!notification.isRead && (
                        <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                      )}
                    </div>
                    
                    <p className="text-gray-600 mt-2">
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center justify-between mt-3">
                      <p className="text-sm text-gray-500">
                        {formatTimestamp(notification.timestamp)}
                      </p>
                      
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        notification.type === 'mention' ? 'bg-blue-100 text-blue-800' :
                        notification.type === 'jira' ? 'bg-orange-100 text-orange-800' :
                        notification.type === 'outlook' ? 'bg-purple-100 text-purple-800' :
                        notification.type === 'task' ? 'bg-green-100 text-green-800' :
                        notification.type === 'poll' ? 'bg-pink-100 text-pink-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔔</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
            <p className="text-gray-600">
              {activeFilter === 'all' 
                ? 'You\'re all caught up! No notifications to show.'
                : `No ${activeFilter} notifications found.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications; 