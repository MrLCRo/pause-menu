import React, { useState, useEffect } from "react";
import "./JobTutorialModal.css";
import { jobs } from "./jobs";
import type { Job } from "./jobs";
import PinIcon from "./assets/job_svg/pin.svg";

const JobTutorialModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="job-tutorial-container">
          <div className="job-list">
            {jobs.map((job, index) => (
              <div
                key={index}
                className={`job-item ${
                  selectedJob?.title === job.title ? "active" : ""
                }`}
                onClick={() => setSelectedJob(job)}
              >
                <img src={job.icon} alt={job.title} className="job-left-icon" />
                <div className="job-text">
                  <div className="job-title">{job.title}</div>
                  <div className="job-hours">{job.hours}</div>
                </div>
                {/* Pin */}
                <img src={PinIcon} alt="pin" className="job-pin-icon" />
              </div>
            ))}
          </div>

          <div className="job-description">
            {selectedJob ? (
              <p>{selectedJob.description}</p>
            ) : (
              <p>Alege un job din listă pentru a vedea descrierea.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobTutorialModal;
