import React from 'react';
import '../styles/patient_dashboard.css';

function PatientDashboard() {
  
 /* 
  TODO: Fetch patient data from FHIR server
  TODO: Add navigation between sections
  TODO: Add real-time data updates
  TODO: Add any interaction if required
*/

  return (
    <div>
      <div className="header">
        <h1>SMART Health Tracker</h1>
        <div className="user-info">Signed in: demo@health.org</div>
      </div>

      <div className="container">
        <div className="sidebar">
          <div className="sidebar-item">Dashboard</div>
          <div className="sidebar-item">Vitals</div>
          <div className="sidebar-item">Medications</div>
          <div className="sidebar-item">Allergies</div>
          <div className="sidebar-item">Conditions</div>
          <div className="sidebar-item">Nutrition</div>
          <div className="sidebar-item">Questionnaires</div>
          <div className="sidebar-item">Care Plan</div>
          <div className="sidebar-item">Goal</div>
        </div>

        <div className="main-content">
          <h2 className="page-title">Patient Dashboard</h2>
          <p className="page-subtitle">patient's demographic + recent clinical data (FHIR).</p>

          <div className="patient-card">
            <div className="patient-name">Patient: Jane Doe (Patient/123)</div>
            <div className="patient-details">
              DOB 1986-07-14 • Female • MRN 000123 • demo@health.org • (555) 010-2025 • 123 Health St
            </div>
          </div>

          <div className="vitals-grid">
            <div className="vital-card">
              <div className="vital-label">Height</div>
              <div className="vital-value">170 cm</div>
            </div>
            <div className="vital-card">
              <div className="vital-label">Weight</div>
              <div className="vital-value">72.4 kg</div>
            </div>
            <div className="vital-card">
              <div className="vital-label">BMI</div>
              <div className="vital-value">22.8 kg/m²</div>
            </div>
            <div className="vital-card">
              <div className="vital-label">Blood Pressure</div>
              <div className="vital-value">118 / 76 mmHg</div>
            </div>
            <div className="vital-card">
              <div className="vital-label">Heart Rate</div>
              <div className="vital-value">68 bpm</div>
            </div>
          </div>

          <div className="bottom-section">
            <div className="section-card">
              <div className="section-title">Recent Observations (Observation)</div>
              <div className="observation-item">
                <div className="observation-left">
                  <span className="observation-date">2025-10-03</span>
                  <span>Body weight</span>
                </div>
                <span className="observation-value">72.4 kg</span>
              </div>
              <div className="observation-item">
                <div className="observation-left">
                  <span className="observation-date">2025-10-03</span>
                  <span>Body height</span>
                </div>
                <span className="observation-value">170 cm</span>
              </div>
              <div className="observation-item">
                <div className="observation-left">
                  <span className="observation-date">2025-10-03</span>
                  <span>Heart rate</span>
                </div>
                <span className="observation-value">68 bpm</span>
              </div>
              <div className="observation-item">
                <div className="observation-left">
                  <span className="observation-date">2025-10-01</span>
                  <span>BMI</span>
                </div>
                <span className="observation-value">22.8 kg/m²</span>
              </div>
            </div>

            <div className="section-card">
              <div className="section-title">Active Medications (MedicationRequest)</div>
              <div className="medication-item">
                <div>
                  <div className="medication-name">Metformin 500 mg tablet</div>
                  <div className="medication-dosage">1 tab PO BID</div>
                </div>
                <div className="medication-status">ACTIVE</div>
              </div>
              <div className="medication-item">
                <div>
                  <div className="medication-name">Lisinopril 10 mg tablet</div>
                  <div className="medication-dosage">1 tab PO daily</div>
                </div>
                <div className="medication-status">ACTIVE</div>
              </div>
              <div className="medication-item">
                <div>
                  <div className="medication-name">Atorvastatin 20 mg</div>
                  <div className="medication-dosage">1 tab PO BID</div>
                </div>
                <div className="medication-status">ACTIVE</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default PatientDashboard;
