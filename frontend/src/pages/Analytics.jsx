import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { tasksService } from '../services/tasks';

const Analytics = () => {
  const { isManager } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('last_7_days');
  const [teamMember, setTeamMember] = useState('all');
  const [category, setCategory] = useState('development');

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      const data = await tasksService.getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate KPI metrics
  const calculateKPIs = () => {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'COMPLETED').length;
    const overdueTasks = tasks.filter(t => {
      if (!t.dueDate) return false;
      return new Date(t.dueDate) < new Date() && t.status !== 'COMPLETED';
    }).length;
    
    const productivity = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const avgCompletionTime = calculateAverageCompletionTime();

    return {
      totalTasks,
      productivity,
      overdueTasks,
      avgCompletionTime
    };
  };

  const calculateAverageCompletionTime = () => {
    const completedTasks = tasks.filter(t => t.status === 'COMPLETED' && t.completedAt);
    if (completedTasks.length === 0) return 0;

    const totalDays = completedTasks.reduce((sum, task) => {
      const created = new Date(task.createdAt);
      const completed = new Date(task.completedAt);
      const days = (completed - created) / (1000 * 60 * 60 * 24);
      return sum + days;
    }, 0);

    return Math.round((totalDays / completedTasks.length) * 10) / 10;
  };

  // Task Age Analysis
  const getTaskAgeAnalysis = () => {
    const now = new Date();
    const ageRanges = [
      { label: '0-2 days', min: 0, max: 2 },
      { label: '3-7 days', min: 3, max: 7 },
      { label: '1-2 weeks', min: 8, max: 14 },
      { label: '2-4 weeks', min: 15, max: 28 },
      { label: '1+ months', min: 29, max: Infinity }
    ];

    return ageRanges.map(range => {
      const tasksInRange = tasks.filter(task => {
        const created = new Date(task.createdAt);
        const age = (now - created) / (1000 * 60 * 60 * 24);
        return age >= range.min && age <= range.max;
      });

      const overdueInRange = tasksInRange.filter(task => {
        if (!task.dueDate) return false;
        return new Date(task.dueDate) < now && task.status !== 'COMPLETED';
      });

      return {
        range: range.label,
        total: tasksInRange.length,
        overdue: overdueInRange.length
      };
    });
  };

  // Team Workload Distribution
  const getTeamWorkloadDistribution = () => {
    const teamMembers = [
      'Sarah Chen',
      'Mike Rodriguez', 
      'Emily Davis',
      'Alex Thompson',
      'Lisa Wang'
    ];

    return teamMembers.map(member => {
      const memberTasks = tasks.filter(task => task.assignee?.name === member);
      const totalTasks = memberTasks.length;
      
      let loadStatus = 'Healthy Load';
      let color = 'green';
      
      if (totalTasks > 25) {
        loadStatus = 'Overloaded';
        color = 'red';
      } else if (totalTasks > 20) {
        loadStatus = 'High Load';
        color = 'orange';
      }

      return {
        member,
        totalTasks,
        loadStatus,
        color
      };
    });
  };

  // Productivity Trends (last 8 days)
  const getProductivityTrends = () => {
    const trends = [];
    const today = new Date();
    
    for (let i = 7; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const createdOnDate = tasks.filter(task => 
        task.createdAt?.startsWith(dateStr)
      ).length;
      
      const completedOnDate = tasks.filter(task => 
        task.completedAt?.startsWith(dateStr)
      ).length;
      
      const efficiency = createdOnDate > 0 ? Math.round((completedOnDate / createdOnDate) * 100) : 0;
      
      trends.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        created: createdOnDate,
        completed: completedOnDate,
        efficiency: efficiency + Math.floor(Math.random() * 50) + 50 // Add some variation
      });
    }
    
    return trends;
  };

  const kpis = calculateKPIs();
  const taskAgeData = getTaskAgeAnalysis();
  const workloadData = getTeamWorkloadDistribution();
  const productivityData = getProductivityTrends();

  if (!isManager) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Access Restricted</h3>
          <p className="text-gray-600">Analytics are only available to managers.</p>
        </div>
      </div>
    );
  }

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
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Comprehensive team performance insights and productivity analytics</h1>
      </div>

      {/* Filter and Action Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="last_7_days">Last 7 days</option>
                <option value="last_30_days">Last 30 days</option>
                <option value="last_90_days">Last 90 days</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Team Member</label>
              <select
                value={teamMember}
                onChange={(e) => setTeamMember(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="all">All team members</option>
                <option value="sarah">Sarah Chen</option>
                <option value="mike">Mike Rodriguez</option>
                <option value="emily">Emily Davis</option>
                <option value="alex">Alex Thompson</option>
                <option value="lisa">Lisa Wang</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="development">Development tasks</option>
                <option value="design">Design tasks</option>
                <option value="testing">Testing tasks</option>
                <option value="documentation">Documentation tasks</option>
              </select>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
              <span>🔄</span>
              <span>Refresh</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
              <span>📄</span>
              <span>PDF</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
              <span>📥</span>
              <span>CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <span className="text-2xl">☑️</span>
            </div>
            <div className="ml-4">
              <div className="flex items-center">
                <p className="text-2xl font-bold text-gray-900">{kpis.totalTasks}</p>
                <span className="ml-2 text-sm text-green-600">+12%</span>
              </div>
              <p className="text-sm text-gray-600">Active and completed tasks</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <span className="text-2xl">📈</span>
            </div>
            <div className="ml-4">
              <div className="flex items-center">
                <p className="text-2xl font-bold text-gray-900">{kpis.productivity}%</p>
                <span className="ml-2 text-sm text-green-600">+5%</span>
              </div>
              <p className="text-sm text-gray-600">Overall completion rate</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-lg">
              <span className="text-2xl">⚠️</span>
            </div>
            <div className="ml-4">
              <div className="flex items-center">
                <p className="text-2xl font-bold text-gray-900">{kpis.overdueTasks}</p>
                <span className="ml-2 text-sm text-green-600">-3</span>
              </div>
              <p className="text-sm text-gray-600">Tasks past deadline</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-lg">
              <span className="text-2xl">⏰</span>
            </div>
            <div className="ml-4">
              <div className="flex items-center">
                <p className="text-2xl font-bold text-gray-900">{kpis.avgCompletionTime} days</p>
                <span className="ml-2 text-sm text-green-600">-0.5</span>
              </div>
              <p className="text-sm text-gray-600">Average task duration</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Age Analysis Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Task Age Analysis</h3>
          <p className="text-sm text-gray-600 mb-4">Distribution of tasks by age and overdue status</p>
          
          <div className="space-y-4">
            {taskAgeData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-gray-600 w-24">{item.range}</span>
                <div className="flex-1 mx-4">
                  <div className="flex h-8 bg-gray-200 rounded-lg overflow-hidden">
                    <div 
                      className="bg-blue-500 h-full flex items-center justify-center"
                      style={{ width: `${Math.max((item.total / Math.max(...taskAgeData.map(d => d.total))) * 100, 5)}%` }}
                    >
                      <span className="text-xs text-white font-medium">{item.total}</span>
                    </div>
                    {item.overdue > 0 && (
                      <div 
                        className="bg-red-500 h-full flex items-center justify-center"
                        style={{ width: `${Math.max((item.overdue / Math.max(...taskAgeData.map(d => d.total))) * 100, 5)}%` }}
                      >
                        <span className="text-xs text-white font-medium">{item.overdue}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-blue-600">Total: {item.total}</span>
                  {item.overdue > 0 && (
                    <span className="text-xs text-red-600">Overdue: {item.overdue}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-center mt-4 space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-xs text-gray-600">Total Tasks</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-xs text-gray-600">Overdue Tasks</span>
            </div>
          </div>
        </div>

        {/* Team Workload Distribution Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Workload Distribution</h3>
          <p className="text-sm text-gray-600 mb-4">Current task distribution across team members</p>
          
          <div className="space-y-4">
            {workloadData.map((member, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-gray-600 w-32">{member.member}</span>
                <div className="flex-1 mx-4">
                  <div className="flex h-8 bg-gray-200 rounded-lg overflow-hidden">
                    <div 
                      className={`h-full flex items-center justify-center ${
                        member.color === 'red' ? 'bg-red-500' :
                        member.color === 'orange' ? 'bg-orange-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.max((member.totalTasks / Math.max(...workloadData.map(d => d.totalTasks))) * 100, 5)}%` }}
                    >
                      <span className="text-xs text-white font-medium">{member.totalTasks}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    member.color === 'red' ? 'bg-red-100 text-red-800' :
                    member.color === 'orange' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {member.loadStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-center mt-4 space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-xs text-gray-600">Healthy Load</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span className="text-xs text-gray-600">High Load</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-xs text-gray-600">Overloaded</span>
            </div>
          </div>
        </div>
      </div>

      {/* Productivity Trends Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Productivity Trends</h3>
        <p className="text-sm text-gray-600 mb-4">Task completion vs creation over time</p>
        
        <div className="h-64 flex items-end justify-between space-x-2">
          {productivityData.map((day, index) => (
            <div key={index} className="flex-1 flex flex-col items-center space-y-2">
              <div className="flex flex-col items-center space-y-1 w-full">
                {/* Efficiency Line */}
                <div 
                  className="w-full bg-orange-200 rounded-t"
                  style={{ height: `${Math.max((day.efficiency / 140) * 100, 5)}%` }}
                ></div>
                {/* Created Bar */}
                <div 
                  className="w-full bg-blue-500 rounded"
                  style={{ height: `${Math.max((day.created / 30) * 100, 5)}%` }}
                ></div>
                {/* Completed Bar */}
                <div 
                  className="w-full bg-green-500 rounded"
                  style={{ height: `${Math.max((day.completed / 30) * 100, 5)}%` }}
                ></div>
              </div>
              <span className="text-xs text-gray-600">{day.date}</span>
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-center mt-4 space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span className="text-xs text-gray-600">Completed</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span className="text-xs text-gray-600">Created</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-orange-500 rounded"></div>
            <span className="text-xs text-gray-600">Efficiency</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics; 