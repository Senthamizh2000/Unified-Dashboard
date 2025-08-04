import React from 'react';

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'task': return '📋';
      case 'poll': return '🗳️';
      case 'jira': return '🎫';
      case 'team': return '👥';
      case 'email': return '📧';
      default: return '📝';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'task': return 'bg-blue-100 text-blue-800';
      case 'poll': return 'bg-purple-100 text-purple-800';
      case 'jira': return 'bg-orange-100 text-orange-800';
      case 'team': return 'bg-green-100 text-green-800';
      case 'email': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <span className="text-lg">{getActivityIcon(activity.type)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">{activity.title}</p>
              <p className="text-xs text-gray-500">{activity.description}</p>
              <div className="flex items-center mt-1 space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getActivityColor(activity.type)}`}>
                  {activity.type}
                </span>
                <span className="text-xs text-gray-400">{formatTime(activity.timestamp)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {activities.length === 0 && (
        <div className="text-center py-8">
          <div className="text-4xl mb-2">📝</div>
          <p className="text-gray-500 text-sm">No recent activity</p>
        </div>
      )}
    </div>
  );
};

export default RecentActivity; 