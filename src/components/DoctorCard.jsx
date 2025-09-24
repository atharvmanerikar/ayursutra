import React, { useState } from 'react';
const DoctorCard = ({ doctor, showHistory = false, onBookAppointment }) => {
  const [showAppointments, setShowAppointments] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const toggleAppointments = (e) => {
    e.stopPropagation();
    setShowAppointments(!showAppointments);
  };

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  const handleBookAppointment = (e) => {
    e.stopPropagation();
    if (onBookAppointment) {
      onBookAppointment(doctor);
    }
  };

  return (
    <div 
      className={`doctor-card ${showDetails ? 'expanded' : ''}`}
      onClick={toggleDetails}
    >
      <div className="doctor-card-header">
        <div className="doctor-avatar">
          <img src={doctor.image} alt={doctor.name} />
        </div>
        <div className="doctor-info">
          <h3>{doctor.name}</h3>
          <p className="specialization">{doctor.specialization}</p>
          <div className="doctor-meta">
            <span className="experience">👨‍⚕️ {doctor.experience} exp</span>
            <span className="rating">⭐ {doctor.rating}</span>
            <span className={`availability ${doctor.available ? 'available' : 'unavailable'}`}>
              {doctor.available ? 'Available' : 'Not Available'}
            </span>
          </div>
          {doctor.available && (
            <p className="next-slot">Next available: {doctor.nextSlot}</p>
          )}
        </div>
      </div>

      {showDetails && (
        <div className="doctor-card-details">
          <div className="about-section">
            <h4>About</h4>
            <p>{doctor.about}</p>
          </div>
          
          <div className="specialties-section">
            <h4>Specialties</h4>
            <div className="specialties-list">
              {doctor.specialties.map((specialty, index) => (
                <span key={index} className="specialty-tag">{specialty}</span>
              ))}
            </div>
          </div>

          <div className="languages-section">
            <h4>Languages</h4>
            <div className="languages-list">
              {doctor.languages.map((lang, index) => (
                <span key={index} className="language-tag">{lang}</span>
              ))}
            </div>
          </div>

          <div className="consultation-fee">
            <h4>Consultation Fee</h4>
            <p>₹{doctor.consultationFee} per session</p>
          </div>

          <div className="doctor-actions">
            <button 
              className="btn btn-primary"
              onClick={handleBookAppointment}
              disabled={!doctor.available}
            >
              Book Appointment
            </button>
            
            {showHistory && (
              <button 
                className="btn btn-secondary"
                onClick={toggleAppointments}
              >
                {showAppointments ? 'Hide History' : 'View History'}
              </button>
            )}
          </div>
        </div>
      )}

      {showAppointments && showHistory && (
        <div className="appointment-history">
          <h4>Appointment History</h4>
          {doctor.appointments && doctor.appointments.length > 0 ? (
            <div className="appointments-list">
              {doctor.appointments.map(appt => (
                <div key={appt.id} className="appointment-item">
                  <div className="appointment-date">
                    {new Date(appt.date).toLocaleDateString()} at {appt.time}
                  </div>
                  <div className={`appointment-status ${appt.status}`}>
                    {appt.status}
                  </div>
                  {appt.prescription && (
                    <div className="appointment-notes">
                      <strong>Notes:</strong> {appt.notes}
                    </div>
                  )}
                  {appt.prescription && (
                    <div className="appointment-prescription">
                      <strong>Prescription:</strong> {appt.prescription}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p>No previous appointments with this doctor.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default DoctorCard;
