import React, { useState } from "react";
import "./JobTutorialModal.css";
import PoliceIcon from "./assets/svg/bank.svg";
import PinIcon from "./assets/job_svg/pin.svg";

interface JobTutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Job {
  title: string;
  description: string;
  icon: string; // icon stânga
  hours: string; // text sub titlu
}

const JobTutorialModal: React.FC<JobTutorialModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Lista job-urilor (poți adăuga titluri și descrieri aici)
  const jobs: Job[] = [
    {
      title: "Polițist",
      description: "Responsabil de menținerea legii și ordinii.",
      icon: PoliceIcon,
      hours: "50 ore",
    },
    {
      title: "Medic",
      description: "Îngrijește sănătatea jucătorilor și tratează răni.",
      icon: PoliceIcon,
      hours: "40 ore",
    },
    {
      title: "Mecanicul",
      description: "Repară vehiculele și întreține serverul.",
      icon: PoliceIcon,
      hours: "30 ore",
    },
    {
      title: "Taximetrist",
      description: "Transportă jucătorii prin oraș și câștigă bani.",
      icon: PoliceIcon,
      hours: "20 ore",
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="job-tutorial-container">
          {/* lista scrollabila */}
          <div className="job-list">
            {jobs.map((job, index) => (
              <div
                key={index}
                className={`job-item ${
                  selectedJob?.title === job.title ? "active" : ""
                }`}
                onClick={() => setSelectedJob(job)}
              >
                {/* Icon stânga */}
                <img src={job.icon} alt={job.title} className="job-left-icon" />

                {/* Titlu + subtext centru */}
                <div className="job-text">
                  <div className="job-title">{job.title}</div>
                  <div className="job-hours">{job.hours}</div>
                </div>

                {/* Pin dreapta jos */}
                <img src={PinIcon} alt="pin" className="job-pin-icon" />
              </div>
            ))}
          </div>

          {/* descriere job */}
          <div className="job-description">
            {selectedJob ? (
              <p>{selectedJob.description}</p>
            ) : (
              <p>Alege un job din listă pentru a vedea descrierea.</p>
            )}
          </div>
        </div>

        <button className="close-btn" onClick={onClose}>
          Închide
        </button>
      </div>
    </div>
  );
};

export default JobTutorialModal;
