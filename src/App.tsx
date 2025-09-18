import "./App.css";
import { useState } from "react";
import JobTutorialModal from "./JobTutorialModal";
import BankIcon from "./assets/svg/bank.svg";
import IdIcon from "./assets/svg/id.svg";
import UserIcon from "./assets/svg/users.svg";
import WalletIcon from "./assets/svg/wallet.svg";
import ResumeIcon from "./assets/svg/resume.svg";
import SettingsIcon from "./assets/svg/settings.svg";
import MapIcon from "./assets/svg/map.svg";
import ExitIcon from "./assets/svg/exit.svg";
import MapImage from "./assets/imgs/map-image.png";
import ExitImage from "./assets/imgs/exit-image.jpg";
import ResumeImage from "./assets/imgs/resume-image.jpg";
import SettingsImage from "./assets/imgs/settings-image.png";
import DiscordLogo from "./assets/imgs/discord.png";
import YoutubeLogo from "./assets/imgs/youtube.png";
import SiteLogo from "./assets/svg/site.svg";
import JobIcon from "./assets/svg/job.svg";
import ClockIcon from "./assets/svg/clock.svg";
import IdModal from "./IdModal";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [showIdModal, setShowIdModal] = useState(false);
  return (
    <div className="app">
      {/* BARA DE SUS */}
      <div className="top-bar">
        <div className="top-item">
          <div className="icon-box">
            <img src={UserIcon} alt="users" className="icon" />
          </div>
          <span>1/128</span>
        </div>

        <div
          className="top-item"
          style={{ cursor: "pointer" }}
          onClick={() => setShowIdModal(true)}
        >
          <div className="icon-box">
            <img src={IdIcon} alt="id" className="icon" />
          </div>
          <span>ID: 1</span>
        </div>

        <div className="top-item">
          <div className="icon-box">
            <img src={ClockIcon} alt="bank" className="icon" />
          </div>
          <span>3000 ore</span>
        </div>

        <div className="top-item">
          <div className="icon-box">
            <img src={BankIcon} alt="bank" className="icon" />
          </div>
          <span>123456$</span>
        </div>

        <div className="top-item">
          <div className="icon-box">
            <img src={WalletIcon} alt="wallet" className="icon" />
          </div>
          <span>123456$</span>
        </div>

        <div className="top-item">
          <div className="icon-box">
            <img src={JobIcon} alt="wallet" className="icon" />
          </div>
          <span>Pescar</span>
        </div>
      </div>

      <div className="content">
        {/* LEFT SIDEBAR */}
        <div className="sidebar-left">
          <button
            className="menu-btn"
            style={{
              position: "relative",
              overflow: "hidden",
              backgroundImage: `url(${ResumeImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.4)",
                zIndex: 0,
              }}
            />

            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <img src={ResumeIcon} alt="resume" className="menu-icon" />
              <div className="menu-content">
                <div className="menu-title">Reia jocul</div>
                <p className="menu-sub">Inchide meniul de pauza</p>
              </div>
            </div>
          </button>

          <button
            className="menu-btn"
            style={{
              position: "relative",
              overflow: "hidden",
              backgroundImage: `url(${MapImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.4)",
                zIndex: 0,
              }}
            />

            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <img src={MapIcon} alt="map" className="menu-icon" />
              <div className="menu-content">
                <div className="menu-title">Harta</div>
                <p className="menu-sub">Deschide harta</p>
              </div>
            </div>
          </button>

          <button
            className="menu-btn"
            style={{
              position: "relative",
              overflow: "hidden",
              backgroundImage: `url(${SettingsImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.4)",
                zIndex: 0,
              }}
            />

            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <img src={SettingsIcon} alt="settings" className="menu-icon" />
              <div className="menu-content">
                <div className="menu-title">Setari</div>
                <p className="menu-sub">Deschide setarile</p>
              </div>
            </div>
          </button>

          <button
            className="menu-btn"
            style={{
              position: "relative",
              overflow: "hidden",
              backgroundImage: `url(${ExitImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.4)",
                zIndex: 0,
              }}
            />

            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <img src={ExitIcon} alt="exit" className="menu-icon" />
              <div className="menu-content">
                <div className="menu-title">Iesi</div>
                <p className="menu-sub">Inchide jocul</p>
              </div>
            </div>
          </button>
        </div>

        {/* CENTRU - gol (background ar fi imaginea in realitate) */}
        <div className="center"></div>

        {/* DREAPTA - SERVER RULES */}
        <div className="sidebar-right">
          <h2 className="sidebar-title">AllPlay</h2>
          <ul className="sidebar-links">
            <ul className="sidebar-links">
              <li>
                <a
                  href="LINK_DISCORD_CAMERA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-link"
                >
                  Update Roleplay
                </a>
              </li>
              <li>
                <a
                  href="LINK_SITE_REGULAMENT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-link"
                >
                  Regulament Server
                </a>
              </li>
              <li>
                <a
                  href="LINK_SITE_COD_PENAL"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-link"
                >
                  Cod Penal
                </a>
              </li>
              <li
                className="sidebar-link"
                style={{ cursor: "pointer" }}
                onClick={() => setShowModal(true)}
              >
                Tutoriale job-uri
              </li>
            </ul>
          </ul>
          {/* social buttons */}
          <div className="sidebar-socials">
            <a href="LINK_DISCORD" target="_blank" rel="noopener noreferrer">
              <img src={DiscordLogo} alt="Discord" className="social-icon" />
            </a>
            <a href="LINK_YOUTUBE" target="_blank" rel="noopener noreferrer">
              <img src={YoutubeLogo} alt="YouTube" className="social-icon" />
            </a>
            <a href="LINK_SITE" target="_blank" rel="noopener noreferrer">
              <img src={SiteLogo} alt="Site" className="social-icon" />
            </a>
          </div>
        </div>
      </div>
      {/* Modalul importat */}
      <JobTutorialModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
      <IdModal isOpen={showIdModal} onClose={() => setShowIdModal(false)} />
    </div>
  );
}
