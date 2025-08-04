import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Notifications = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      // Mock notifications data - in real implementation, this would call an API
      const mockNotifications = [
        {
          id: 1,
          type: 'mention',
          title: 'You were mentioned in Teams',
          message: 'Sarah Johnson mentioned you in Project Alpha Discussion',
          timestamp: '2024-08-04T02:07:00',
          isRead: false,
          source: 'teams',
          sourceId: 'chat-123'
        },
        {
          id: 2,
          type: 'jira',
          title: 'New JIRA ticket assigned',
          message: 'PROJ-123: Database Optimization Issue assigned to you',
          timestamp: '2024-08-04T01:30:00',
          isRead: false,
          source: 'jira',
          sourceId: 'PROJ-123'
        },
        {
          id: 3,
          type: 'outlook',
          title: 'New email from Lisa Wang',
          message: 'Weekly Team Update - Budget approval needed',
          timestamp: '2024-08-04T00:45:00',
          isRead: true,
          source: 'outlook',
          sourceId: 'email-456'
        },
        {
          id: 4,
          type: 'task',
          title: 'Task status updated',
          message: 'Database optimization task marked as completed',
          timestamp: '2024-08-03T22:15:00',
          isRead: true,
          source: 'tasks',
          sourceId: 'task-789'
        },
        {
          id: 5,
          type: 'poll',
          title: 'New poll created',
          message: 'Team lunch preference poll is now active',
          timestamp: '2024-08-03T21:30:00',
          isRead: false,
          source: 'polls',
          sourceId: 'poll-101'
        },
        {
          id: 6,
          type: 'mention',
          title: 'You were mentioned in JIRA',
          message: 'Mike Chen mentioned you in PROJ-124: UI Design Review',
          timestamp: '2024-08-03T20:45:00',
          isRead: false,
          source: 'jira',
          sourceId: 'PROJ-124'
        },
        {
          id: 7,
          type: 'outlook',
          title: 'Meeting invitation',
          message: 'Client presentation meeting scheduled for tomorrow',
          timestamp: '2024-08-03T19:30:00',
          isRead: true,
          source: 'outlook',
          sourceId: 'meeting-202'
        },
        {
          id: 8,
          type: 'task',
          title: 'Task deadline approaching',
          message: 'Frontend development task due in 2 hours',
          timestamp: '2024-08-03T18:15:00',
          isRead: false,
          source: 'tasks',
          sourceId: 'task-303'
        }
      ];

      setNotifications(mockNotifications);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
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
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  };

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
      case 'mention': return 'bg-blue-100 text-blue-800';
      case 'jira': return 'bg-orange-100 text-orange-800';
      case 'outlook': return 'bg-green-100 text-green-800';
      case 'task': return 'bg-purple-100 text-purple-800';
      case 'poll': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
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
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.isRead;
    if (filter === 'mentions') return notification.type === 'mention';
    if (filter === 'tasks') return notification.source === 'tasks';
    if (filter === 'jira') return notification.source === 'jira';
    if (filter === 'outlook') return notification.source === 'outlook';
    if (filter === 'polls') return notification.source === 'polls';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600">Stay updated with all your activities and mentions</p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500">
            {unreadCount} unread of {notifications.length} total
          </span>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="btn btn-secondary text-sm"
            >
              Mark all as read
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setFilter('all')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              filter === 'all'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              filter === 'unread'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Unread ({unreadCount})
          </button>
          <button
            onClick={() => setFilter('mentions')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              filter === 'mentions'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Mentions ({notifications.filter(n => n.type === 'mention').length})
          </button>
          <button
            onClick={() => setFilter('tasks')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              filter === 'tasks'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Tasks ({notifications.filter(n => n.source === 'tasks').length})
          </button>
          <button
            onClick={() => setFilter('jira')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              filter === 'jira'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            JIRA ({notifications.filter(n => n.source === 'jira').length})
          </button>
        </nav>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-lg border border-gray-200 p-6 cursor-pointer transition-all hover:shadow-md ${
                !notification.isRead ? 'border-l-4 border-l-blue-500 bg-blue-50' : ''
              }`}
              onClick={() => handleNotificationClick(notification)}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-medium text-gray-900">
                        {notification.title}
                      </h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getNotificationColor(notification.type)}`}>
                        {notification.type}
                      </span>
                      {!notification.isRead && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      )}
                    </div>
                    <span className="text-sm text-gray-500">
                      {formatTimestamp(notification.timestamp)}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-3">{notification.message}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">Source:</span>
                      <span className="text-xs font-medium text-gray-700 capitalize">
                        {notification.source}
                      </span>
                      {notification.sourceId && (
                        <span className="text-xs text-gray-500">
                          ({notification.sourceId})
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-blue-600 font-medium">
                        Click to view →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔔</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
            <p className="text-gray-600">
              {filter === 'all' 
                ? 'You\'re all caught up! No notifications to show.'
                : `No ${filter} notifications found.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications; 