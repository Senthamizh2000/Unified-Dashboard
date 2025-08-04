import React from 'react';
import { useNavigate } from 'react-router-dom';

const QuickActions = ({ isManager }) => {
  const navigate = useNavigate();

  const actions = [
    {
      id: 'create-task',
      label: 'Create Task',
      icon: '📋',
      path: '/tasks',
      color: 'bg-blue-500 hover:bg-blue-600',
      show: isManager
    },
    {
      id: 'create-poll',
      label: 'Create Poll',
      icon: '🗳️',
      path: '/polls',
      color: 'bg-purple-500 hover:bg-purple-600',
      show: isManager
    },
    {
      id: 'integrations-hub',
      label: 'Integrations Hub',
      icon: '⚙️',
      path: '/integrations',
      color: 'bg-indigo-500 hover:bg-indigo-600',
      show: true
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: '🔔',
      path: '/notifications',
      color: 'bg-red-500 hover:bg-red-600',
      show: true
    },
    {
      id: 'compose-email',
      label: 'Compose Email',
      icon: '📧',
      path: '/outlook',
      color: 'bg-green-500 hover:bg-green-600',
      show: true
    },
    {
      id: 'view-teams',
      label: 'View Teams',
      icon: '👥',
      path: '/teams',
      color: 'bg-indigo-500 hover:bg-indigo-600',
      show: true
    }
  ];

  const handleAction = (action) => {
    navigate(action.path);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {actions.filter(action => action.show).map((action) => (
          <button
            key={action.id}
            onClick={() => handleAction(action)}
            className={`${action.color} text-white p-4 rounded-lg flex flex-col items-center justify-center space-y-2 transition-colors duration-200`}
          >
            <span className="text-2xl">{action.icon}</span>
            <span className="text-xs font-medium text-center">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions; 