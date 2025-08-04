import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Teams = () => {
  const { isManager } = useAuth();
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    members: []
  });

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      // Mock data for now - in real implementation, this would call an API
      const mockTeams = [
        {
          id: 1,
          name: 'Development Team',
          description: 'Software development and maintenance',
          members: ['John Manager', 'Employee 1', 'Employee 2'],
          createdAt: '2024-01-15'
        },
        {
          id: 2,
          name: 'Design Team',
          description: 'UI/UX design and creative work',
          members: ['Employee 3'],
          createdAt: '2024-01-20'
        }
      ];
      setTeams(mockTeams);
    } catch (error) {
      console.error('Error fetching teams:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    try {
      const newTeam = {
        id: teams.length + 1,
        ...formData,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setTeams([...teams, newTeam]);
      setShowCreateForm(false);
      setFormData({ name: '', description: '', members: [] });
      alert('Team created successfully!');
    } catch (error) {
      console.error('Error creating team:', error);
      alert('Failed to create team. Please try again.');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Group teams by date
  const groupTeamsByDate = (teams) => {
    const grouped = {};
    teams.forEach(team => {
      const date = new Date(team.created).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(team);
    });
    return grouped;
  };

  const groupedTeams = groupTeamsByDate(teams);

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
          <h1 className="text-2xl font-bold text-gray-900">Teams</h1>
          <p className="text-gray-600">Manage your project teams and collaborations</p>
        </div>
        
        {isManager && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn btn-primary"
          >
            Create Team
          </button>
        )}
      </div>

      {/* Create Team Form */}
      {showCreateForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Create New Team</h2>
          <form onSubmit={handleCreateTeam} className="space-y-4">
            <div>
              <label htmlFor="name" className="label">
                Team Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="input"
                placeholder="Enter team name"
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
                placeholder="Enter team description"
              />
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
                Create Team
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Teams List */}
      {Object.keys(groupedTeams).length > 0 ? (
        <div className="space-y-6">
          {Object.entries(groupedTeams).map(([date, teams]) => (
            <div key={date} className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                {date}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teams.map((team) => (
                  <div key={team.id} className="card">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{team.name}</h3>
                      <span className="text-xs text-gray-500">{team.createdAt}</span>
                    </div>
                    <p className="text-gray-600 mb-4">{team.description}</p>
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Members ({team.members.length})</h4>
                      <div className="space-y-1">
                        {team.members.map((member, index) => (
                          <div key={index} className="text-sm text-gray-600 flex items-center">
                            <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                            {member}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <button className="text-sm text-primary-600 hover:text-primary-700">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">👥</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No teams found</h3>
          <p className="text-gray-600">Create your first team to get started with collaboration.</p>
        </div>
      )}
    </div>
  );
};

export default Teams; 