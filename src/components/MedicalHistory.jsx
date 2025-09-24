import React, { useState } from 'react';

const MedicalHistory = ({ medicalHistory, setMedicalHistory }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    condition: '',
    diagnosisDate: new Date().toISOString().split('T')[0],
    status: 'Ongoing',
    notes: '',
    treatments: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCondition = {
      id: Date.now(),
      condition: formData.condition,
      diagnosisDate: formData.diagnosisDate,
      status: formData.status,
      notes: formData.notes,
      treatments: formData.treatments.split(',').map(t => t.trim()).filter(t => t)
    };

    setMedicalHistory(prev => [...prev, newCondition]);
    setFormData({
      condition: '',
      diagnosisDate: new Date().toISOString().split('T')[0],
      status: 'Ongoing',
      notes: '',
      treatments: ''
    });
    setShowForm(false);
  };

  const deleteCondition = (id) => {
    if (window.confirm('Are you sure you want to delete this condition?')) {
      setMedicalHistory(prev => prev.filter(cond => cond.id !== id));
    }
  };

  return (
    <div className="medical-history-section">
      <div className="section-header">
        <h3>Medical History</h3>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Add Condition'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="medical-form">
          <div className="form-group">
            <label>Condition</label>
            <input
              type="text"
              name="condition"
              value={formData.condition}
              onChange={handleInputChange}
              required
              placeholder="e.g., Hypertension"
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Diagnosis Date</label>
              <input
                type="date"
                name="diagnosisDate"
                value={formData.diagnosisDate}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                required
              >
                <option value="Ongoing">Ongoing</option>
                <option value="Resolved">Resolved</option>
                <option value="Chronic">Chronic</option>
                <option value="Under Control">Under Control</option>
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="Additional details about the condition"
              rows="3"
            />
          </div>
          
          <div className="form-group">
            <label>Treatments (comma separated)</label>
            <input
              type="text"
              name="treatments"
              value={formData.treatments}
              onChange={handleInputChange}
              placeholder="e.g., Medication, Therapy, Lifestyle changes"
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Save</button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {medicalHistory.length > 0 ? (
        <div className="conditions-list">
          {medicalHistory.map(condition => (
            <div key={condition.id} className="condition-card">
              <div className="condition-header">
                <h4>{condition.condition}</h4>
                <div className="condition-meta">
                  <span className={`status ${condition.status.toLowerCase().replace(' ', '-')}`}>
                    {condition.status}
                  </span>
                  <span className="diagnosis-date">
                    Diagnosed: {new Date(condition.diagnosisDate).toLocaleDateString()}
                  </span>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteCondition(condition.id)}
                    title="Delete condition"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              {condition.notes && (
                <div className="condition-notes">
                  <p>{condition.notes}</p>
                </div>
              )}
              
              {condition.treatments && condition.treatments.length > 0 && (
                <div className="condition-treatments">
                  <h5>Treatments:</h5>
                  <div className="treatment-tags">
                    {condition.treatments.map((treatment, idx) => (
                      <span key={idx} className="treatment-tag">
                        {treatment}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No medical history recorded yet. Add your first condition to get started.</p>
        </div>
      )}
    </div>
  );
};

export default MedicalHistory;
