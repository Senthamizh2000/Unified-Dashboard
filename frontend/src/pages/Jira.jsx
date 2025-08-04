import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Jira = () => {
  const { isManager } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState('all');
  const [formData, setFormData] = useState({
    summary: '',
    description: '',
    priority: 'MEDIUM',
    assignee: '',
    type: 'BUG'
  });

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      // Mock data for JIRA tickets
      const mockTickets = [
        { id: 1, key: 'PROJ-101', summary: 'Fix login authentication', description: 'Users are unable to login with their credentials', status: 'OPEN', priority: 'HIGH', assignee: 'John Doe', type: 'BUG', created: '2024-01-15', updated: '2024-01-20' },
        { id: 2, key: 'PROJ-102', summary: 'Update user dashboard', description: 'Add new widgets and improve user experience', status: 'IN_PROGRESS', priority: 'MEDIUM', assignee: 'Jane Smith', type: 'FEATURE', created: '2024-01-10', updated: '2024-01-19' },
        { id: 3, key: 'PROJ-103', summary: 'Database optimization', description: 'Optimize database queries for better performance', status: 'RESOLVED', priority: 'LOW', assignee: 'Mike Johnson', type: 'TASK', created: '2024-01-05', updated: '2024-01-18' },
        { id: 4, key: 'PROJ-104', summary: 'API documentation', description: 'Create comprehensive API documentation', status: 'CLOSED', priority: 'MEDIUM', assignee: 'Sarah Wilson', type: 'TASK', created: '2024-01-01', updated: '2024-01-15' },
        { id: 5, key: 'PROJ-105', summary: 'Security vulnerability fix', description: 'Fix XSS vulnerability in user input fields', status: 'OPEN', priority: 'URGENT', assignee: 'Alex Brown', type: 'BUG', created: '2024-01-21', updated: '2024-01-21' }
      ];
      setTickets(mockTickets);
    } catch (error) {
      console.error('Error fetching tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    try {
      const newTicket = {
        id: tickets.length + 1,
        key: `PROJ-${String(tickets.length + 1).padStart(3, '0')}`,
        ...formData,
        status: 'OPEN',
        created: new Date().toISOString().split('T')[0],
        updated: new Date().toISOString().split('T')[0]
      };
      setTickets([newTicket, ...tickets]);
      setShowCreateForm(false);
      setFormData({ summary: '', description: '', priority: 'MEDIUM', assignee: '', type: 'BUG' });
      alert('Ticket created successfully!');
    } catch (error) {
      console.error('Error creating ticket:', error);
      alert('Failed to create ticket. Please try again.');
    }
  };

  const handleUpdateStatus = async (ticketId, status) => {
    try {
      setTickets(tickets.map(ticket => 
        ticket.id === ticketId 
          ? { ...ticket, status, updated: new Date().toISOString().split('T')[0] }
          : ticket
      ));
    } catch (error) {
      console.error('Error updating ticket status:', error);
    }
  };

  const handleDeleteTicket = async (ticketId) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      try {
        setTickets(tickets.filter(ticket => ticket.id !== ticketId));
      } catch (error) {
        console.error('Error deleting ticket:', error);
      }
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'OPEN': return 'bg-orange-100 text-orange-800';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
      case 'RESOLVED': return 'bg-green-100 text-green-800';
      case 'CLOSED': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'URGENT': return 'bg-red-100 text-red-800';
      case 'HIGH': return 'bg-orange-100 text-orange-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'LOW': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'BUG': return 'bg-red-100 text-red-800';
      case 'FEATURE': return 'bg-blue-100 text-blue-800';
      case 'TASK': return 'bg-green-100 text-green-800';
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

  const filteredTickets = tickets.filter(ticket => {
    if (filter === 'all') return true;
    return ticket.status === filter;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">JIRA Tickets</h1>
          <p className="text-gray-600">Manage and track your JIRA tickets</p>
        </div>
        
        {isManager && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn btn-primary"
          >
            Create Ticket
          </button>
        )}
      </div>

      {/* Filter */}
      <div className="flex space-x-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded-lg text-sm font-medium ${
            filter === 'all' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'
          }`}
        >
          All
        </button>
        {['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-3 py-1 rounded-lg text-sm font-medium ${
              filter === status ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700'
            }`}
          >
            {status.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Create Ticket Form */}
      {showCreateForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Create New Ticket</h2>
          <form onSubmit={handleCreateTicket} className="space-y-4">
            <div>
              <label htmlFor="summary" className="label">
                Summary *
              </label>
              <input
                id="summary"
                name="summary"
                type="text"
                required
                value={formData.summary}
                onChange={handleChange}
                className="input"
                placeholder="Enter ticket summary"
              />
            </div>

            <div>
              <label htmlFor="description" className="label">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
                className="input"
                placeholder="Enter ticket description"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="priority" className="label">
                  Priority
                </label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="URGENT">Urgent</option>
                </select>
              </div>

              <div>
                <label htmlFor="type" className="label">
                  Type
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="BUG">Bug</option>
                  <option value="FEATURE">Feature</option>
                  <option value="TASK">Task</option>
                </select>
              </div>

              <div>
                <label htmlFor="assignee" className="label">
                  Assignee
                </label>
                <input
                  id="assignee"
                  name="assignee"
                  type="text"
                  value={formData.assignee}
                  onChange={handleChange}
                  className="input"
                  placeholder="Enter assignee name"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
              >
                Create Ticket
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tickets List */}
      <div className="space-y-3">
        {filteredTickets.map((ticket) => (
          <div key={ticket.id} className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-medium text-gray-900">{ticket.key}</h3>
                  <span className="text-sm text-gray-500">-</span>
                  <h3 className="font-medium text-gray-900">{ticket.summary}</h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">{ticket.description}</p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>Assignee: {ticket.assignee || 'Unassigned'}</span>
                  <span>Created: {formatDate(ticket.created)}</span>
                  <span>Updated: {formatDate(ticket.updated)}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(ticket.status)}`}>
                  {ticket.status.replace('_', ' ')}
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(ticket.priority)}`}>
                  {ticket.priority}
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(ticket.type)}`}>
                  {ticket.type}
                </span>
              </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-gray-200 flex justify-between items-center">
              <div className="flex space-x-2">
                {isManager && (
                  <>
                    <select
                      value={ticket.status}
                      onChange={(e) => handleUpdateStatus(ticket.id, e.target.value)}
                      className="text-xs border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="OPEN">Open</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="RESOLVED">Resolved</option>
                      <option value="CLOSED">Closed</option>
                    </select>
                    <button
                      onClick={() => handleDeleteTicket(ticket.id)}
                      className="text-xs text-red-600 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTickets.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎫</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tickets found</h3>
          <p className="text-gray-600">Create your first ticket to get started with issue tracking.</p>
        </div>
      )}
    </div>
  );
};

export default Jira; 