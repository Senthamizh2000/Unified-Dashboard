import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { useNavigate } from 'react-router-dom';
import { tasksService } from '../services/tasks';
import TaskList from '../components/tasks/TaskList';
import TaskForm from '../components/tasks/TaskForm';
import { TASK_STATUSES } from '../utils/constants';

const Tasks = () => {
  const { isManager } = useAuth();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [assigneeFilter, setAssigneeFilter] = useState('');
  const [dueDateFrom, setDueDateFrom] = useState('');
  const [dueDateTo, setDueDateTo] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await tasksService.getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      await tasksService.createTask(taskData);
      setShowCreateForm(false);
      fetchTasks();
      
      // Add notification for new task
      addNotification({
        type: 'task',
        title: 'New task created',
        message: `Task "${taskData.title}" has been created and assigned to ${taskData.assignee || 'Unassigned'}`,
        source: 'tasks',
        sourceId: `task-${Date.now()}`
      });
      
      alert('Task created successfully!');
    } catch (error) {
      console.error('Error creating task:', error);
      alert('Failed to create task. Please check the form and try again.');
    }
  };

  const handleUpdateStatus = async (taskId, status) => {
    try {
      await tasksService.updateTaskStatus(taskId, status);
      fetchTasks();
      
      // Find the task to get its title
      const task = tasks.find(t => t.id === taskId);
      if (task) {
        // Add notification for status update
        addNotification({
          type: 'task',
          title: 'Task status updated',
          message: `Task "${task.title}" has been marked as ${status.replace('_', ' ').toLowerCase()}`,
          source: 'tasks',
          sourceId: `task-${taskId}`
        });
      }
    } catch (error) {
      console.error('Error updating task status:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const task = tasks.find(t => t.id === taskId);
        await tasksService.deleteTask(taskId);
        fetchTasks();
        
        if (task) {
          // Add notification for task deletion
          addNotification({
            type: 'task',
            title: 'Task deleted',
            message: `Task "${task.title}" has been deleted`,
            source: 'tasks',
            sourceId: `task-${taskId}`
          });
        }
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  // Calculate task statistics
  const taskStats = {
    total: tasks.length,
    inProgress: tasks.filter(t => t.status === TASK_STATUSES.IN_PROGRESS).length,
    completed: tasks.filter(t => t.status === TASK_STATUSES.COMPLETED).length,
    overdue: tasks.filter(t => {
      if (!t.dueDate) return false;
      return new Date(t.dueDate) < new Date() && t.status !== TASK_STATUSES.COMPLETED;
    }).length,
    pending: tasks.filter(t => t.status === TASK_STATUSES.PENDING).length
  };

  // AI Insights
  const highPriorityTasks = tasks.filter(t => 
    t.priority === 'HIGH' && t.status !== TASK_STATUSES.COMPLETED
  ).slice(0, 2);

  const stagnantTasks = tasks.filter(t => {
    if (t.status === TASK_STATUSES.COMPLETED) return false;
    const lastUpdate = new Date(t.updatedAt || t.createdAt);
    const daysSinceUpdate = (new Date() - lastUpdate) / (1000 * 60 * 60 * 24);
    return daysSinceUpdate > 3;
  }).slice(0, 1);

  // Filter tasks based on search and filters
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = !searchTerm || 
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = !statusFilter || task.status === statusFilter;
    const matchesCategory = !categoryFilter || task.category === categoryFilter;
    const matchesPriority = !priorityFilter || task.priority === priorityFilter;
    const matchesAssignee = !assigneeFilter || task.assignee?.name === assigneeFilter;
    
    const matchesDueDate = !dueDateFrom && !dueDateTo || (() => {
      if (!task.dueDate) return true;
      const taskDate = new Date(task.dueDate);
      const fromDate = dueDateFrom ? new Date(dueDateFrom) : null;
      const toDate = dueDateTo ? new Date(dueDateTo) : null;
      
      if (fromDate && toDate) {
        return taskDate >= fromDate && taskDate <= toDate;
      } else if (fromDate) {
        return taskDate >= fromDate;
      } else if (toDate) {
        return taskDate <= toDate;
      }
      return true;
    })();

    return matchesSearch && matchesStatus && matchesCategory && 
           matchesPriority && matchesAssignee && matchesDueDate;
  });

  // Get unique values for filters
  const categories = [...new Set(tasks.map(t => t.category).filter(Boolean))];
  const assignees = [...new Set(tasks.map(t => t.assignee?.name).filter(Boolean))];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Task Management</h1>
          <p className="text-gray-600 mt-2">Manage and track your team's tasks with AI-powered insights.</p>
        </div>
        
        <div className="flex space-x-3">
          {isManager && (
            <button 
              onClick={() => navigate('/analytics')}
              className="btn btn-secondary flex items-center space-x-2"
            >
              <span>📊</span>
              <span>View Analytics</span>
            </button>
          )}
        {isManager && (
          <button
            onClick={() => setShowCreateForm(true)}
              className="btn btn-primary flex items-center space-x-2"
          >
              <span>+</span>
              <span>New Task</span>
          </button>
        )}
        </div>
      </div>

      {/* Task Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <span className="text-2xl">☑️</span>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-blue-600">{taskStats.total}</p>
              <p className="text-sm font-medium text-blue-600">Total Tasks</p>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-lg">
              <span className="text-2xl">⏰</span>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-orange-600">{taskStats.inProgress}</p>
              <p className="text-sm font-medium text-orange-600">In Progress</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <span className="text-2xl">✅</span>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-green-600">{taskStats.completed}</p>
              <p className="text-sm font-medium text-green-600">Completed</p>
            </div>
          </div>
        </div>

        <div className="bg-red-50 p-6 rounded-lg border border-red-200">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-lg">
              <span className="text-2xl">⚠️</span>
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-red-600">{taskStats.overdue}</p>
              <p className="text-sm font-medium text-red-600">Overdue</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">AI Insights</h2>
            <p className="text-gray-600">Smart recommendations for your tasks</p>
          </div>
          <button className="text-sm text-gray-500 hover:text-gray-700">Collapse</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* High Priority Tasks */}
          {highPriorityTasks.length > 0 && (
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <div className="flex items-center mb-3">
                <span className="text-lg mr-2">📈</span>
                <h3 className="font-semibold text-orange-800">{highPriorityTasks.length} High Priority Tasks</h3>
              </div>
              <p className="text-sm text-orange-700 mb-3">
                Focus on completing high-priority tasks first. {highPriorityTasks[0]?.title} should be your next priority.
              </p>
              <div className="space-y-2 mb-3">
                {highPriorityTasks.map((task) => (
                  <div key={task.id} className="flex justify-between items-center text-sm">
                    <span className="text-orange-800 truncate">{task.title}</span>
                    <span className="text-orange-600">Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
              <button className="text-sm text-orange-600 hover:text-orange-700 font-medium">
                View Tasks
              </button>
            </div>
          )}

          {/* Stagnant Tasks */}
          {stagnantTasks.length > 0 && (
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <div className="flex items-center mb-3">
                <span className="text-lg mr-2">⏰</span>
                <h3 className="font-semibold text-yellow-800">{stagnantTasks.length} Stagnant Task</h3>
              </div>
              <p className="text-sm text-yellow-700 mb-3">
                Some tasks haven't been updated in over 3 days. Check if there are any blockers.
              </p>
              <div className="space-y-2 mb-3">
                {stagnantTasks.map((task) => (
                  <div key={task.id} className="flex justify-between items-center text-sm">
                    <span className="text-yellow-800 truncate">{task.title}</span>
                    <span className="text-yellow-600">Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
              <button className="text-sm text-yellow-600 hover:text-yellow-700 font-medium">
                Review Tasks
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter Tasks Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Filter Tasks</h2>
          <span className="text-sm text-gray-500">({taskStats.total} total, {filteredTasks.length} showing)</span>
        </div>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Search Tasks</label>
            <input
              type="text"
              placeholder="Search by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">Select an option</option>
              {Object.values(TASK_STATUSES).map(status => (
                <option key={status} value={status}>{status.replace('_', ' ')}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">Select an option</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">Select an option</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
            <select
              value={assigneeFilter}
              onChange={(e) => setAssigneeFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">Select an option</option>
              {assignees.map(assignee => (
                <option key={assignee} value={assignee}>{assignee}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Due Date Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date From</label>
            <input
              type="date"
              value={dueDateFrom}
              onChange={(e) => setDueDateFrom(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date To</label>
            <input
              type="date"
              value={dueDateTo}
              onChange={(e) => setDueDateTo(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>

        {/* Status Tabs */}
        <div className="flex space-x-1">
        <button
          onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === 'all' ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            To Do ({taskStats.pending})
          </button>
          <button
            onClick={() => setFilter(TASK_STATUSES.IN_PROGRESS)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === TASK_STATUSES.IN_PROGRESS ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            In Progress ({taskStats.inProgress})
          </button>
          <button
            onClick={() => setFilter('urgent')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === 'urgent' ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Urgent ({tasks.filter(t => t.priority === 'URGENT' && t.status !== TASK_STATUSES.COMPLETED).length})
        </button>
          <button
            onClick={() => setFilter(TASK_STATUSES.COMPLETED)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === TASK_STATUSES.COMPLETED ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Completed ({taskStats.completed})
          </button>
        </div>
      </div>

      {/* Create Task Form */}
      {showCreateForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Create New Task</h2>
          <TaskForm
            onSubmit={handleCreateTask}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      {/* Task List */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input type="checkbox" className="rounded border-gray-300" />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  TASK ↕️
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ASSIGNEE ↕️
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  CATEGORY ↕️
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  STATUS ↕️
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  PRIORITY ↕️
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  DUE DATE ↕️
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ACTIONS
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTasks.map((task) => (
                <tr key={task.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="flex items-center">
                        <h3 className="text-sm font-medium text-gray-900">{task.title}</h3>
                        {task.dueDate && new Date(task.dueDate) < new Date() && task.status !== TASK_STATUSES.COMPLETED && (
                          <span className="ml-2 text-red-500">⚠️</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {task.assignee?.name || 'Unassigned'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {task.category || 'General'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="relative">
                      <select
                        value={task.status}
                        onChange={(e) => handleUpdateStatus(task.id, e.target.value)}
                        className={`px-2 py-1 text-xs font-medium rounded-full border-0 focus:ring-2 focus:ring-blue-500 ${
                          task.status === TASK_STATUSES.COMPLETED ? 'bg-green-100 text-green-800' :
                          task.status === TASK_STATUSES.IN_PROGRESS ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        <option value={TASK_STATUSES.PENDING}>⏳ Pending</option>
                        <option value={TASK_STATUSES.IN_PROGRESS}>▶️ In Progress</option>
                        <option value={TASK_STATUSES.COMPLETED}>✅ Completed</option>
                        <option value={TASK_STATUSES.CANCELLED}>❌ Cancelled</option>
                      </select>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      task.priority === 'URGENT' ? 'bg-red-100 text-red-800' :
                      task.priority === 'HIGH' ? 'bg-orange-100 text-orange-800' :
                      task.priority === 'MEDIUM' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {task.priority === 'URGENT' ? '🔥 Urgent' :
                       task.priority === 'HIGH' ? '📈 High' :
                       task.priority === 'MEDIUM' ? '➖ Medium' :
                       '📉 Low'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">👁️</button>
                      {isManager && (
                        <button 
                          onClick={() => handleDeleteTask(task.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          🗑️
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
            <p className="text-gray-600">Create your first task to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tasks; 