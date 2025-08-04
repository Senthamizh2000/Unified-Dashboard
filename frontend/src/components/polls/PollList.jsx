import React from 'react';
import PollCard from './PollCard';

const PollList = ({ polls, onVote, onClose, isManager, view }) => {
  if (polls.length === 0) {
    return (
      <div className="card">
        <div className="text-center py-8">
          <p className="text-gray-500">
            {view === 'active' ? 'No active polls found.' : 'No polls created yet.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {polls.map((poll) => (
        <PollCard
          key={poll.id}
          poll={poll}
          onVote={onVote}
          onClose={onClose}
          isManager={isManager}
          view={view}
        />
      ))}
    </div>
  );
};

export default PollList; 