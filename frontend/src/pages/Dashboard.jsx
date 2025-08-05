import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { tasksService } from '../services/tasks';
import { pollsService } from '../services/polls';
import { TASK_STATUSES } from '../utils/constants';
import QuickActions from '../components/common/QuickActions';
import RecentActivity from '../components/common/RecentActivity';

const Dashboard = () => {
  const { user, isManager } = useAuth();
  const [activeTab, setActiveTab] = useState('tasks');
  const [stats, setStats] = useState({
    tasks: {
      total: 0,
      pending: 0,
      inProgress: 0,
      completed: 0,
      cancelled: 0
    },
    polls: {
      active: 0,
      total: 0
    },
    jira: {
      total: 0,
      open: 0,
      inProgress: 0,
      resolved: 0,
      closed: 0
    },
    teams: {
      total: 0,
      active: 0
    },
    outlook: {
      unread: 0,
      total: 0
    }
  });
  const [data, setData] = useState({
    tasks: [],
    polls: [],
    jira: [],
    teams: [],
    outlook: []
  });
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

    const fetchDashboardData = async () => {
      try {
      setLoading(true);
        const [tasks, polls] = await Promise.all([
          tasksService.getTasks(),
          pollsService.getActivePolls()
        ]);

      // Mock data for JIRA, Teams, and Outlook
      const mockJira = [
        { id: 1, key: 'PROJ-101', summary: 'Fix login authentication', status: 'OPEN', priority: 'HIGH', assignee: 'John Doe', created: '2024-01-15', updated: '2024-01-20' },
        { id: 2, key: 'PROJ-102', summary: 'Update user dashboard', status: 'IN_PROGRESS', priority: 'MEDIUM', assignee: 'Jane Smith', created: '2024-01-10', updated: '2024-01-19' },
        { id: 3, key: 'PROJ-103', summary: 'Database optimization', status: 'RESOLVED', priority: 'LOW', assignee: 'Mike Johnson', created: '2024-01-05', updated: '2024-01-18' },
        { id: 4, key: 'PROJ-104', summary: 'API documentation', status: 'CLOSED', priority: 'MEDIUM', assignee: 'Sarah Wilson', created: '2024-01-01', updated: '2024-01-15' }
      ];

      const mockTeams = [
        { id: 1, name: 'Development Team', status: 'ACTIVE', members: 5, created: '2024-01-15', lastActivity: '2024-01-20' },
        { id: 2, name: 'Design Team', status: 'ACTIVE', members: 3, created: '2024-01-10', lastActivity: '2024-01-19' },
        { id: 3, name: 'QA Team', status: 'ACTIVE', members: 4, created: '2024-01-05', lastActivity: '2024-01-18' }
      ];

      const mockOutlook = [
        { id: 1, from: 'system@company.com', subject: 'Task Assignment: Complete Project Documentation', timestamp: '2024-01-20T10:30:00', read: false, type: 'task' },
        { id: 2, from: 'hr@company.com', subject: 'Monthly Team Meeting Reminder', timestamp: '2024-01-19T16:45:00', read: true, type: 'meeting' },
        { id: 3, from: 'admin@company.com', subject: 'System Maintenance Notification', timestamp: '2024-01-18T14:20:00', read: false, type: 'system' },
        { id: 4, from: 'manager@company.com', subject: 'Weekly Progress Report', timestamp: '2024-01-17T09:15:00', read: true, type: 'report' }
      ];

      // Calculate stats
        const taskStats = {
        total: tasks.length,
        pending: tasks.filter(t => t.status === TASK_STATUSES.PENDING).length,
        inProgress: tasks.filter(t => t.status === TASK_STATUSES.IN_PROGRESS).length,
        completed: tasks.filter(t => t.status === TASK_STATUSES.COMPLETED).length,
        cancelled: tasks.filter(t => t.status === TASK_STATUSES.CANCELLED).length
      };

      const pollStats = {
        active: polls.length,
        total: polls.length
      };

      const jiraStats = {
        total: mockJira.length,
        open: mockJira.filter(j => j.status === 'OPEN').length,
        inProgress: mockJira.filter(j => j.status === 'IN_PROGRESS').length,
        resolved: mockJira.filter(j => j.status === 'RESOLVED').length,
        closed: mockJira.filter(j => j.status === 'CLOSED').length
      };

      const teamStats = {
        total: mockTeams.length,
        active: mockTeams.filter(t => t.status === 'ACTIVE').length
      };

      const outlookStats = {
        total: mockOutlook.length,
        unread: mockOutlook.filter(e => !e.read).length
      };

      setStats({
        tasks: taskStats,
        polls: pollStats,
        jira: jiraStats,
        teams: teamStats,
        outlook: outlookStats
      });

      setData({
        tasks: tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
        polls: polls.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
        jira: mockJira.sort((a, b) => new Date(b.updated) - new Date(a.updated)),
        teams: mockTeams.sort((a, b) => new Date(b.lastActivity) - new Date(a.lastActivity)),
        outlook: mockOutlook.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      });

      // Generate recent activities
      const recentActivities = [
        {
          type: 'task',
          title: 'New task created',
          description: 'Database optimization task assigned to Mike Johnson',
          timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString()
        },
        {
          type: 'poll',
          title: 'New poll created',
          description: 'Team lunch preference poll is now active',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
        },
        {
          type: 'jira',
          title: 'JIRA ticket updated',
          description: 'PROJ-102 status changed to In Progress',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
        },
        {
          type: 'email',
          title: 'New email received',
          description: 'System notification about task assignment',
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
        },
        {
          type: 'team',
          title: 'Team activity',
          description: 'Development team had a meeting',
          timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
        }
      ];
      setActivities(recentActivities);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
      case 'COMPLETED': return 'bg-green-100 text-green-800';
      case 'CANCELLED': return 'bg-red-100 text-red-800';
      case 'OPEN': return 'bg-orange-100 text-orange-800';
      case 'RESOLVED': return 'bg-green-100 text-green-800';
      case 'CLOSED': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH': return 'bg-red-100 text-red-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'LOW': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderTasksTab = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{stats.tasks.total}</div>
          <div className="text-sm text-blue-600">Total Tasks</div>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-yellow-600">{stats.tasks.pending}</div>
          <div className="text-sm text-yellow-600">Pending</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{stats.tasks.inProgress}</div>
          <div className="text-sm text-blue-600">In Progress</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{stats.tasks.completed}</div>
          <div className="text-sm text-green-600">Completed</div>
        </div>
      </div>
      
      <div className="space-y-3">
        {data.tasks.map((task) => (
          <div key={task.id} className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{task.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                <div className="flex items-center mt-2 space-x-4">
                  <span className="text-xs text-gray-500">Assignee: {task.assignee?.name || 'Unassigned'}</span>
                  <span className="text-xs text-gray-500">Created: {formatDate(task.createdAt)}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                  {task.status.replace('_', ' ')}
                </span>
                {task.priority && (
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPollsTab = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">{stats.polls.active}</div>
          <div className="text-sm text-purple-600">Active Polls</div>
        </div>
        <div className="bg-indigo-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-indigo-600">{stats.polls.total}</div>
          <div className="text-sm text-indigo-600">Total Polls</div>
        </div>
      </div>
      
      <div className="space-y-3">
        {data.polls.map((poll) => (
          <div key={poll.id} className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{poll.question}</h3>
                <p className="text-sm text-gray-600 mt-1">{poll.description}</p>
                <div className="flex items-center mt-2 space-x-4">
                  <span className="text-xs text-gray-500">Created by: {poll.createdBy?.name || 'Unknown'}</span>
                  <span className="text-xs text-gray-500">Created: {formatDate(poll.createdAt)}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                  Active
                </span>
                <span className="text-xs text-gray-500">{poll.options?.length || 0} options</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderJiraTab = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{stats.jira.total}</div>
          <div className="text-sm text-blue-600">Total Tickets</div>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-orange-600">{stats.jira.open}</div>
          <div className="text-sm text-orange-600">Open</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{stats.jira.inProgress}</div>
          <div className="text-sm text-blue-600">In Progress</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{stats.jira.resolved}</div>
          <div className="text-sm text-green-600">Resolved</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-gray-600">{stats.jira.closed}</div>
          <div className="text-sm text-gray-600">Closed</div>
        </div>
      </div>
      
      <div className="space-y-3">
        {data.jira.map((ticket) => (
          <div key={ticket.id} className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h3 className="font-medium text-gray-900">{ticket.key}</h3>
                  <span className="text-sm text-gray-500">-</span>
                  <h3 className="font-medium text-gray-900">{ticket.summary}</h3>
                </div>
                <div className="flex items-center mt-2 space-x-4">
                  <span className="text-xs text-gray-500">Assignee: {ticket.assignee}</span>
                  <span className="text-xs text-gray-500">Created: {formatDate(ticket.created)}</span>
                  <span className="text-xs text-gray-500">Updated: {formatDate(ticket.updated)}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(ticket.status)}`}>
                  {ticket.status.replace('_', ' ')}
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(ticket.priority)}`}>
                  {ticket.priority}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTeamsTab = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{stats.teams.total}</div>
          <div className="text-sm text-green-600">Total Teams</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{stats.teams.active}</div>
          <div className="text-sm text-blue-600">Active Teams</div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.teams.map((team) => (
          <div key={team.id} className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-medium text-gray-900">{team.name}</h3>
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                {team.status}
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Members:</span>
                <span className="font-medium">{team.members}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Created:</span>
                <span className="text-gray-500">{formatDate(team.created)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Last Activity:</span>
                <span className="text-gray-500">{formatDate(team.lastActivity)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderOutlookTab = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{stats.outlook.total}</div>
          <div className="text-sm text-blue-600">Total Emails</div>
        </div>
        <div className="bg-red-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-red-600">{stats.outlook.unread}</div>
          <div className="text-sm text-red-600">Unread</div>
        </div>
      </div>
      
      <div className="space-y-3">
        {data.outlook.map((email) => (
          <div key={email.id} className={`p-4 rounded-lg border ${email.read ? 'bg-white border-gray-200' : 'bg-blue-50 border-blue-200'}`}>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{email.type === 'task' ? '📋' : email.type === 'meeting' ? '📅' : email.type === 'system' ? '⚙️' : '📧'}</span>
                  <h3 className="font-medium text-gray-900">{email.subject}</h3>
                  {!email.read && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">From: {email.from}</p>
                <div className="flex items-center mt-2 space-x-4">
                  <span className="text-xs text-gray-500">Type: {email.type}</span>
                  <span className="text-xs text-gray-500">Received: {formatDate(email.timestamp)}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${email.read ? 'bg-gray-100 text-gray-800' : 'bg-blue-100 text-blue-800'}`}>
                  {email.read ? 'Read' : 'Unread'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const tabs = [
    { id: 'tasks', name: 'Total Tasks', icon: '📋', stats: `${stats.tasks.pending} pending, ${stats.tasks.completed} completed, ${stats.tasks.inProgress} in-progress` },
    { id: 'polls', name: 'Active Polls', icon: '🗳️', stats: `${stats.polls.active} active polls` },
    { id: 'integrations', name: 'Integrations Hub', icon: '⚙️', stats: `${stats.teams.total + stats.outlook.total + stats.jira.total} total items` },
    { id: 'notifications', name: 'Notifications', icon: '🔔', stats: `${stats.outlook.unread} unread emails` }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600">Here's your comprehensive dashboard overview.</p>
      </div>

      {/* Quick Actions */}
      <QuickActions isManager={isManager} />

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <div className="flex flex-col items-start">
                <span>{tab.name}</span>
                <span className="text-xs text-gray-400">{tab.stats}</span>
            </div>
            </button>
          ))}
        </nav>
        </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'tasks' && renderTasksTab()}
        {activeTab === 'polls' && renderPollsTab()}
        {activeTab === 'integrations' && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">⚙️</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Integrations Hub</h3>
            <p className="text-gray-600 mb-4">View all your mentions and notifications from Teams, Outlook, and JIRA in one place.</p>
            <button 
              onClick={() => window.location.href = '/integrations'}
              className="btn btn-primary"
            >
              Go to Integrations Hub
            </button>
          </div>
        )}
        {activeTab === 'notifications' && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔔</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Notifications</h3>
            <p className="text-gray-600 mb-4">View all your notifications and mentions from across all platforms.</p>
            <button 
              onClick={() => window.location.href = '/notifications'}
              className="btn btn-primary"
            >
              Go to Notifications
            </button>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <RecentActivity activities={activities} />
        </div>
    </div>
  );
};

export default Dashboard; 