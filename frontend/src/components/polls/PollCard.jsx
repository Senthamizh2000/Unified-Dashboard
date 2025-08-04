import React, { useState } from 'react';
import { pollsService } from '../../services/polls';

const PollCard = ({ poll, onVote, onClose, isManager, view }) => {
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return 'No expiration';
    return new Date(dateString).toLocaleDateString();
  };

  const handleVote = async (optionId) => {
    try {
      await onVote(poll.id, optionId);
    } catch (error) {
      console.error('Error voting:', error);
    }
  };

  const handleShowResults = async () => {
    if (!results) {
      setLoading(true);
      try {
        const data = await pollsService.getPollResults(poll.id);
        setResults(data);
      } catch (error) {
        console.error('Error fetching results:', error);
      } finally {
        setLoading(false);
      }
    }
    setShowResults(!showResults);
  };

  const totalVotes = poll.options?.reduce((sum, option) => sum + option.voteCount, 0) || 0;

  return (
    <div className="card">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{poll.title}</h3>
          <p className="text-gray-600 mt-1">{poll.question}</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            poll.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}>
            {poll.active ? 'Active' : 'Closed'}
          </span>
          {isManager && view === 'created' && poll.active && (
            <button
              onClick={() => onClose(poll.id)}
              className="btn btn-danger text-xs"
            >
              Close
            </button>
          )}
        </div>
      </div>

      <div className="text-sm text-gray-500 mb-4">
        <p>Created by: {poll.creator?.name}</p>
        <p>Expires: {formatDate(poll.expiresAt)}</p>
        <p>Total votes: {totalVotes}</p>
      </div>

      {poll.active && poll.options && (
        <div className="space-y-2 mb-4">
          <h4 className="font-medium text-gray-900">Vote:</h4>
          {poll.options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleVote(option.id)}
              className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {option.optionText}
            </button>
          ))}
        </div>
      )}

      <div className="flex justify-between items-center">
        <button
          onClick={handleShowResults}
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          {loading ? 'Loading...' : showResults ? 'Hide Results' : 'View Results'}
        </button>
      </div>

      {showResults && results && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-3">Results:</h4>
          <div className="space-y-2">
            {results.options.map((option) => {
              const percentage = results.totalVotes > 0 
                ? Math.round((option.votes / results.totalVotes) * 100) 
                : 0;
              
              return (
                <div key={option.id} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{option.text}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-600 h-2 rounded-full" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-12">
                      {option.votes} ({percentage}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default PollCard; 