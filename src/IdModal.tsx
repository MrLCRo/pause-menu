import React, { useState, useEffect } from "react";
import "./Id.css";
import ClockIcon from "./assets/svg/clockAlb.svg";
import IdIcon from "./assets/svg/idAlb.svg";
import DangerIcon from "./assets/svg/danger.svg";
import IdCardIcon from "./assets/svg/idCard.svg";
import BirthDayIcon from "./assets/svg/birthday.svg";
import MuscleIcon from "./assets/svg/muscle.svg";

interface IdModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const IdModal: React.FC<IdModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<"IC" | "OOC">("IC");

  // 🔹 Închidere cu ESC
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
        <h2>Informatii ID:</h2>
        <div className="tab-buttons">
          <button
            className={`tab-btn ${activeTab === "IC" ? "active" : ""}`}
            onClick={() => setActiveTab("IC")}
          >
            Informații IC
          </button>
          <button
            className={`tab-btn ${activeTab === "OOC" ? "active" : ""}`}
            onClick={() => setActiveTab("OOC")}
          >
            Informații OOC
          </button>
        </div>
        {/* continut tab */}
        <div className="tab-content">
          {activeTab === "IC" ? (
            <div className="ic-two-columns">
              <div className="ic-col">
                <h3>Detalii IC</h3>
                <ul className="ic-list">
                  <li>
                    <img src={IdCardIcon} alt="Nume" className="ic-job-icon" />
                    <span>Nume:</span>
                  </li>
                  <li>
                    <img src={IdCardIcon} alt="CNP" className="ic-job-icon" />
                    <span>CNP:</span>
                  </li>
                  <li>
                    <img
                      src={BirthDayIcon}
                      alt="Varsta"
                      className="ic-job-icon"
                    />
                    <span>Varsta:</span>
                  </li>
                  <li>
                    <img src={ClockIcon} alt="Adresa" className="ic-job-icon" />
                    <span>Adresa:</span>
                  </li>
                  <li>
                    <img src={MuscleIcon} alt="Fizic" className="ic-job-icon" />
                    <span>Fizic:</span>
                  </li>
                </ul>
              </div>
              <div className="ic-col">
                <h3>Job-uri</h3>
                <ul className="ic-list">
                  <li>
                    <img
                      src={ClockIcon}
                      alt="autobuz"
                      className="ic-job-icon"
                    />
                    <span>autobuz</span>
                  </li>
                  <li>
                    <img
                      src={DangerIcon}
                      alt="electrician"
                      className="ic-job-icon"
                    />
                    <span>electrician</span>
                  </li>
                  <li>
                    <img
                      src={IdIcon}
                      alt="furat din buzunare"
                      className="ic-job-icon"
                    />
                    <span>furat din buzunare</span>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="ic-grid">
              <div className="ic-item">
                <img src={IdIcon} alt="Discord" className="social-icon" />
                <span>ID: 111</span>
              </div>
              <div className="ic-item">
                <img src={ClockIcon} alt="Discord" className="social-icon" />
                <span>Ore jucate pe cont: 3000</span>
              </div>
              <div className="ic-item">
                <img src={DangerIcon} alt="Discord" className="social-icon" />
                <span>Ban-uri: 0</span>
              </div>
              <div className="ic-item">
                <img src={DangerIcon} alt="Discord" className="social-icon" />
                <span>Warn-uri: 0</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IdModal;
