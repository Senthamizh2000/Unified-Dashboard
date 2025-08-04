import React, { useState } from 'react';
import { STATUS_COLORS, PRIORITY_COLORS, TASK_STATUSES } from '../../utils/constants';

const TaskCard = ({ task, onUpdateStatus, onDelete, isManager }) => {
  const [showActions, setShowActions] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${STATUS_COLORS[task.status]}`}>
              {task.status.replace('_', ' ')}
            </span>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${PRIORITY_COLORS[task.priority]}`}>
              {task.priority}
            </span>
          </div>
          
          {task.description && (
            <p className="text-gray-600 mb-3">{task.description}</p>
          )}
          
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>Assigned to: {task.assignee?.name || 'Unassigned'}</span>
            <span>Created by: {task.creator?.name}</span>
            <span>Due: {formatDate(task.dueDate)}</span>
          </div>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowActions(!showActions)}
            className="p-2 text-gray-400 hover:text-gray-600"
          >
            ⋮
          </button>
          
          {showActions && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-10">
              <div className="py-1">
                {/* Status Update Options */}
                {Object.values(TASK_STATUSES).map(status => (
                  <button
                    key={status}
                    onClick={() => {
                      onUpdateStatus(task.id, status);
                      setShowActions(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Mark as {status.replace('_', ' ')}
                  </button>
                ))}
                
                {/* Delete Option (Managers only) */}
                {isManager && (
                  <button
                    onClick={() => {
                      onDelete(task.id);
                      setShowActions(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Delete Task
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard; 