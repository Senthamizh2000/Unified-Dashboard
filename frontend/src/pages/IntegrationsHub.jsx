import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const IntegrationsHub = () => {
  const { user } = useAuth();
  const [integrations, setIntegrations] = useState([]);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [selectedIntegration, setSelectedIntegration] = useState('all');

  useEffect(() => {
    fetchIntegrationsData();
    fetchNotifications();
  }, []);

  const fetchIntegrationsData = async () => {
    try {
      setLoading(true);
      // Mock data for integrations - in real implementation, this would call APIs
      const mockData = [
        {
          id: 1,
          type: 'teams',
          title: 'Project Alpha Discussion',
          sender: 'Sarah Johnson',
          timestamp: '2024-08-04T02:07:00',
          content: '@john.doe Can you review the latest design mockups? We need your feedback before the client meeting tomorrow. The new user interface looks great but I want to make sure we\'re aligned on the navigation structure.',
          priority: 'high',
          mentions: ['Sarah Johnson', 'Mike Chen', 'Lisa Wang'],
          aiSummary: 'Discussion about design mockups review needed before client meeting. Navigation structure alignment required.',
          isUnread: true,
          requiresAction: true
        },
        {
          id: 2,
          type: 'jira',
          title: 'PROJ-123: Database Optimization Issue',
          sender: 'Mike Chen',
          timestamp: '2024-08-04T01:30:00',
          content: '@john.doe Please review the database performance issue. The query optimization you suggested last week needs to be implemented. This is blocking the release.',
          priority: 'urgent',
          mentions: ['John Doe', 'Alex Thompson'],
          aiSummary: 'Database performance issue blocking release. Query optimization implementation required.',
          isUnread: false,
          requiresAction: true
        },
        {
          id: 3,
          type: 'outlook',
          title: 'Weekly Team Update',
          sender: 'Lisa Wang',
          timestamp: '2024-08-04T00:45:00',
          content: 'Hi @john.doe, please find attached the weekly progress report. We need your approval on the budget allocation for next quarter.',
          priority: 'medium',
          mentions: ['John Doe', 'Sarah Johnson'],
          aiSummary: 'Weekly progress report with budget allocation approval needed for next quarter.',
          isUnread: true,
          requiresAction: false
        },
        {
          id: 4,
          type: 'teams',
          title: 'Client Meeting Preparation',
          sender: 'Alex Thompson',
          timestamp: '2024-08-03T23:20:00',
          content: '@john.doe @sarah.johnson Let\'s prepare for tomorrow\'s client meeting. I\'ve updated the presentation with the latest metrics.',
          priority: 'high',
          mentions: ['John Doe', 'Sarah Johnson', 'Alex Thompson'],
          aiSummary: 'Client meeting preparation with updated presentation and latest metrics.',
          isUnread: false,
          requiresAction: true
        },
        {
          id: 5,
          type: 'jira',
          title: 'PROJ-124: UI Bug Fix',
          sender: 'Sarah Johnson',
          timestamp: '2024-08-03T22:15:00',
          content: '@john.doe There\'s a critical UI bug in the login page. Users are unable to access the system. Please prioritize this fix.',
          priority: 'urgent',
          mentions: ['John Doe'],
          aiSummary: 'Critical UI bug in login page preventing user access. Immediate fix required.',
          isUnread: true,
          requiresAction: true
        },
        {
          id: 6,
          type: 'outlook',
          title: 'Project Budget Approval',
          sender: 'Mike Chen',
          timestamp: '2024-08-03T21:30:00',
          content: '@john.doe @lisa.wang Please review the attached budget proposal for Q4. We need your approval by Friday.',
          priority: 'high',
          mentions: ['John Doe', 'Lisa Wang'],
          aiSummary: 'Q4 budget proposal requires approval by Friday.',
          isUnread: false,
          requiresAction: true
        }
      ];

      setIntegrations(mockData);
    } catch (error) {
      console.error('Error fetching integrations data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchNotifications = async () => {
    try {
      // Mock notifications data
      const mockNotifications = [
        {
          id: 1,
          type: 'mention',
          title: 'You were mentioned in Teams',
          message: 'Sarah Johnson mentioned you in Project Alpha Discussion',
          timestamp: '2024-08-04T02:07:00',
          isRead: false
        },
        {
          id: 2,
          type: 'jira',
          title: 'New JIRA ticket assigned',
          message: 'PROJ-123: Database Optimization Issue assigned to you',
          timestamp: '2024-08-04T01:30:00',
          isRead: false
        },
        {
          id: 3,
          type: 'outlook',
          title: 'New email from Lisa Wang',
          message: 'Weekly Team Update - Budget approval needed',
          timestamp: '2024-08-04T00:45:00',
          isRead: true
        },
        {
          id: 4,
          type: 'task',
          title: 'Task status updated',
          message: 'Database optimization task marked as completed',
          timestamp: '2024-08-03T22:15:00',
          isRead: true
        }
      ];

      setNotifications(mockNotifications);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const getIntegrationStats = () => {
    const teams = integrations.filter(item => item.type === 'teams').length;
    const outlook = integrations.filter(item => item.type === 'outlook').length;
    const jira = integrations.filter(item => item.type === 'jira').length;
    
    return { teams, outlook, jira };
  };

  const getIntegrationStatus = () => {
    return [
      { name: 'Microsoft Teams', status: 'connected', lastSync: '2 minutes ago' },
      { name: 'Outlook', status: 'connected', lastSync: '5 minutes ago' },
      { name: 'JIRA', status: 'connected', lastSync: '1 minute ago' }
    ];
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'teams': return '💬';
      case 'outlook': return '📧';
      case 'jira': return '🎫';
      default: return '📢';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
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

  // Filter integrations based on search, filter, and selected integration
  const filteredIntegrations = integrations.filter(item => {
    const matchesSearch = !searchTerm || 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sender.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = 
      filter === 'all' ||
      (filter === 'unread' && item.isUnread) ||
      (filter === 'high_priority' && (item.priority === 'high' || item.priority === 'urgent')) ||
      (filter === 'mentions' && item.mentions.length > 0) ||
      (filter === 'action_required' && item.requiresAction);

    const matchesIntegration = 
      selectedIntegration === 'all' || 
      item.type === selectedIntegration;

    return matchesSearch && matchesFilter && matchesIntegration;
  });

  const sortedIntegrations = [...filteredIntegrations].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.timestamp) - new Date(a.timestamp);
    } else {
      return new Date(a.timestamp) - new Date(b.timestamp);
    }
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const stats = getIntegrationStats();
  const integrationStatus = getIntegrationStatus();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 p-6">
        {/* Integrations Section */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Integrations
          </h3>
          <div className="space-y-2">
            <button 
              onClick={() => setSelectedIntegration(selectedIntegration === 'teams' ? 'all' : 'teams')}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                selectedIntegration === 'teams' 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                <span className="text-lg mr-3">💬</span>
                <span className="font-medium">Teams</span>
              </div>
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                {stats.teams}
              </span>
            </button>
            
            <button 
              onClick={() => setSelectedIntegration(selectedIntegration === 'outlook' ? 'all' : 'outlook')}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                selectedIntegration === 'outlook' 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                <span className="text-lg mr-3">📧</span>
                <span className="font-medium">Outlook</span>
              </div>
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                {stats.outlook}
              </span>
            </button>
            
            <button 
              onClick={() => setSelectedIntegration(selectedIntegration === 'jira' ? 'all' : 'jira')}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                selectedIntegration === 'jira' 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                <span className="text-lg mr-3">🎫</span>
                <span className="font-medium">JIRA</span>
              </div>
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                {stats.jira}
              </span>
            </button>
          </div>
        </div>

        {/* Integration Status Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
              Integration Status
            </h3>
            <button className="text-xs text-blue-600 hover:text-blue-700">
              Refresh All
            </button>
          </div>
          <div className="space-y-3">
            {integrationStatus.map((integration, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{integration.name}</p>
                    <p className="text-xs text-green-600">connected</p>
                    <p className="text-xs text-gray-500">Last sync: {integration.lastSync}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                <span className="mr-2">⚙️</span>
                Integrations Hub
              </h1>
              <p className="text-gray-600 mt-1">
                Unified view of Teams, Outlook, and JIRA with AI-powered insights
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search across Teams, Outlook, and JIRA..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6">
          {/* Filter and Sort */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex space-x-1">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-1 ${
                  filter === 'all' ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>📋</span>
                <span>All</span>
              </button>
              <button
                onClick={() => setFilter('unread')}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  filter === 'unread' ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Unread
              </button>
              <button
                onClick={() => setFilter('high_priority')}
                className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-1 ${
                  filter === 'high_priority' ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>⚠️</span>
                <span>High Priority</span>
              </button>
              <button
                onClick={() => setFilter('mentions')}
                className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-1 ${
                  filter === 'mentions' ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>@</span>
                <span>Mentions</span>
              </button>
              <button
                onClick={() => setFilter('action_required')}
                className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-1 ${
                  filter === 'action_required' ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>⏰</span>
                <span>Action Required</span>
              </button>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                {sortedIntegrations.length} of {integrations.length} items
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Items List */}
          <div className="space-y-4">
            {sortedIntegrations.map((item) => (
              <div key={item.id} className={`bg-white rounded-lg border border-gray-200 p-6 ${item.isUnread ? 'border-l-4 border-l-blue-500' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">{getTypeIcon(item.type)}</span>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-medium text-gray-900">{item.title}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(item.priority)}`}>
                          {item.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {item.sender} • {formatTimestamp(item.timestamp)}
                      </p>
                      <p className="text-gray-700 mb-4">{item.content}</p>
                      
                      {/* AI Summary */}
                      <div className="bg-blue-50 p-3 rounded-lg mb-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span>✨</span>
                            <span className="text-sm font-medium text-blue-800">AI Summary</span>
                          </div>
                          <button className="text-blue-600 hover:text-blue-700">
                            <span>▼</span>
                          </button>
                        </div>
                        <p className="text-sm text-blue-700 mt-2">{item.aiSummary}</p>
                      </div>

                      {/* Mentions */}
                      {item.mentions.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs text-gray-500 mb-1">Mentioned:</p>
                          <div className="flex flex-wrap gap-1">
                            {item.mentions.map((mention, index) => (
                              <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                                {mention}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center justify-between">
                        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                          + Create Task
                        </button>
                        <button className="text-sm text-gray-600 hover:text-gray-700 flex items-center space-x-1">
                          <span>View Details</span>
                          <span>🔗</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {sortedIntegrations.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IntegrationsHub; 