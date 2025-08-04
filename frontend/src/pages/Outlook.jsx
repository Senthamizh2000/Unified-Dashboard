import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Outlook = () => {
  const { user } = useAuth();
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showComposeForm, setShowComposeForm] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [formData, setFormData] = useState({
    to: '',
    subject: '',
    body: ''
  });

  useEffect(() => {
    fetchEmails();
  }, []);

  const fetchEmails = async () => {
    try {
      setLoading(true);
      // Mock data for now - in real implementation, this would call an API
      const mockEmails = [
        {
          id: 1,
          from: 'system@company.com',
          to: user?.email || 'manager@company.com',
          subject: 'Task Assignment: Complete Project Documentation',
          body: 'You have been assigned a new task. Please review and update the status.',
          timestamp: '2024-01-15T10:30:00',
          read: false,
          type: 'task'
        },
        {
          id: 2,
          from: 'system@company.com',
          to: user?.email || 'manager@company.com',
          subject: 'New Poll Created: Team Lunch Preference',
          body: 'A new poll has been created. Please participate in the team decision.',
          timestamp: '2024-01-15T09:15:00',
          read: true,
          type: 'poll'
        },
        {
          id: 3,
          from: 'hr@company.com',
          to: user?.email || 'manager@company.com',
          subject: 'Monthly Team Meeting Reminder',
          body: 'This is a reminder for the monthly team meeting scheduled for tomorrow.',
          timestamp: '2024-01-14T16:45:00',
          read: true,
          type: 'meeting'
        }
      ];
      setEmails(mockEmails);
    } catch (error) {
      console.error('Error fetching emails:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleComposeEmail = async (e) => {
    e.preventDefault();
    try {
      const newEmail = {
        id: emails.length + 1,
        from: user?.email || 'manager@company.com',
        ...formData,
        timestamp: new Date().toISOString(),
        read: false,
        type: 'sent'
      };
      setEmails([newEmail, ...emails]);
      setShowComposeForm(false);
      setFormData({ to: '', subject: '', body: '' });
      alert('Email sent successfully!');
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send email. Please try again.');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const markAsRead = (emailId) => {
    setEmails(emails.map(email => 
      email.id === emailId ? { ...email, read: true } : email
    ));
  };

  const getEmailIcon = (type) => {
    switch (type) {
      case 'task': return '📋';
      case 'poll': return '🗳️';
      case 'meeting': return '📅';
      case 'sent': return '📤';
      default: return '📧';
    }
  };

  // Group emails by date
  const groupEmailsByDate = (emails) => {
    const grouped = {};
    emails.forEach(email => {
      const date = new Date(email.timestamp).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(email);
    });
    return grouped;
  };

  const groupedEmails = groupEmailsByDate(emails);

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
          <h1 className="text-2xl font-bold text-gray-900">Outlook</h1>
          <p className="text-gray-600">Manage your emails and communications</p>
        </div>
        
        <button
          onClick={() => setShowComposeForm(true)}
          className="btn btn-primary"
        >
          Compose Email
        </button>
      </div>

      {/* Compose Email Form */}
      {showComposeForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Compose New Email</h2>
          <form onSubmit={handleComposeEmail} className="space-y-4">
            <div>
              <label htmlFor="to" className="label">
                To *
              </label>
              <input
                id="to"
                name="to"
                type="email"
                required
                value={formData.to}
                onChange={handleChange}
                className="input"
                placeholder="Enter recipient email"
              />
            </div>

            <div>
              <label htmlFor="subject" className="label">
                Subject *
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                className="input"
                placeholder="Enter email subject"
              />
            </div>

            <div>
              <label htmlFor="body" className="label">
                Message *
              </label>
              <textarea
                id="body"
                name="body"
                rows="6"
                required
                value={formData.body}
                onChange={handleChange}
                className="input"
                placeholder="Enter your message"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowComposeForm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
              >
                Send Email
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Email List */}
      <div className="card">
        {Object.keys(groupedEmails).length > 0 ? (
          <div className="space-y-6">
            {Object.entries(groupedEmails).map(([date, emails]) => (
              <div key={date} className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                  {date}
                </h3>
                <div className="space-y-2">
                  {emails.map((email) => (
                    <div
                      key={email.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        email.read ? 'bg-white' : 'bg-blue-50 border-blue-200'
                      } ${selectedEmail?.id === email.id ? 'ring-2 ring-primary-500' : ''}`}
                      onClick={() => {
                        setSelectedEmail(email);
                        markAsRead(email.id);
                      }}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="text-2xl">{getEmailIcon(email.type)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-gray-900">{email.from}</span>
                              {!email.read && (
                                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                              )}
                            </div>
                            <span className="text-sm text-gray-500">
                              {new Date(email.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="text-sm font-medium text-gray-900 mt-1">
                            {email.subject}
                          </div>
                          <div className="text-sm text-gray-600 mt-1 truncate">
                            {email.body}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📧</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No emails found</h3>
            <p className="text-gray-600">Your inbox is empty. Compose a new email to get started.</p>
          </div>
        )}
      </div>

      {/* Email Detail View */}
      {selectedEmail && (
        <div className="card">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Email Details</h2>
            <button
              onClick={() => setSelectedEmail(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <span className="text-sm font-medium text-gray-500">From:</span>
              <p className="text-gray-900">{selectedEmail.from}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">To:</span>
              <p className="text-gray-900">{selectedEmail.to}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Subject:</span>
              <p className="text-gray-900">{selectedEmail.subject}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Date:</span>
              <p className="text-gray-900">
                {new Date(selectedEmail.timestamp).toLocaleString()}
              </p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Message:</span>
              <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-900 whitespace-pre-wrap">{selectedEmail.body}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Outlook; 