import React from 'react';
import TaskCard from './TaskCard';
import { STATUS_COLORS, PRIORITY_COLORS } from '../../utils/constants';

const TaskList = ({ tasks, onUpdateStatus, onDelete, isManager }) => {
  if (tasks.length === 0) {
    return (
      <div className="card">
        <div className="text-center py-8">
          <p className="text-gray-500">No tasks found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onUpdateStatus={onUpdateStatus}
          onDelete={onDelete}
          isManager={isManager}
        />
      ))}
    </div>
  );
};

export default TaskList; 