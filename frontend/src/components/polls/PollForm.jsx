import React, { useState } from 'react';

const PollForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    question: '',
    options: ['', ''],
    expiresAt: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({
      ...formData,
      options: newOptions
    });
  };

  const addOption = () => {
    if (formData.options.length < 10) {
      setFormData({
        ...formData,
        options: [...formData.options, '']
      });
    }
  };

  const removeOption = (index) => {
    if (formData.options.length > 2) {
      const newOptions = formData.options.filter((_, i) => i !== index);
      setFormData({
        ...formData,
        options: newOptions
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate options
    const validOptions = formData.options.filter(option => option.trim() !== '');
    if (validOptions.length < 2) {
      alert('Please provide at least 2 options');
      return;
    }

    setLoading(true);
    
    try {
      const pollData = {
        ...formData,
        options: validOptions,
        expiresAt: formData.expiresAt ? new Date(formData.expiresAt).toISOString() : null
      };
      
      await onSubmit(pollData);
    } catch (error) {
      console.error('Error creating poll:', error);
      alert('Failed to create poll. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="label">
          Poll Title *
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          value={formData.title}
          onChange={handleChange}
          className="input"
          placeholder="Enter poll title"
        />
      </div>

      <div>
        <label htmlFor="question" className="label">
          Question *
        </label>
        <textarea
          id="question"
          name="question"
          rows="3"
          required
          value={formData.question}
          onChange={handleChange}
          className="input"
          placeholder="Enter your question"
        />
      </div>

      <div>
        <label className="label">
          Options * (at least 2)
        </label>
        <div className="space-y-2">
          {formData.options.map((option, index) => (
            <div key={index} className="flex space-x-2">
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                className="input flex-1"
                placeholder={`Option ${index + 1}`}
                required
              />
              {formData.options.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeOption(index)}
                  className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>
        {formData.options.length < 10 && (
          <button
            type="button"
            onClick={addOption}
            className="mt-2 text-sm text-primary-600 hover:text-primary-700"
          >
            + Add Option
          </button>
        )}
      </div>

      <div>
        <label htmlFor="expiresAt" className="label">
          Expiration Date
        </label>
        <input
          id="expiresAt"
          name="expiresAt"
          type="datetime-local"
          value={formData.expiresAt}
          onChange={handleChange}
          className="input"
        />
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Poll'}
        </button>
      </div>
    </form>
  );
};

export default PollForm; 