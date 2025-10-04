import React, { useState, useEffect } from "react";
import "./vip.css";
import ArrowLeft from "./assets/imgs/arrow-left.png";
import ArrowRight from "./assets/imgs/arrow-right.png";

interface VipProps {
  isOpen: boolean;
  onClose: () => void;
}

const packages = [
  {
    name: "VIP Basic",
    price: "6 AP COIN",
    benefits: ["Acces de bază", "Skin unic", "Bonus la salariu"],
  },
  {
    name: "VIP Plus",
    price: "12 AP COIN",
    benefits: ["Toate de la Basic", "Mașină temporară", "Acces la garaj VIP"],
  },
  {
    name: "VIP Pro",
    price: "18 AP COIN",
    benefits: ["Toate de la Plus", "Mașină permanentă", "Acces la HQ VIP"],
  },
  {
    name: "VIP Advanced",
    price: "25 AP COIN",
    benefits: [
      "Toate de la Pro",
      "Teleportare rapidă",
      "Acces la event-uri exclusive",
    ],
  },
  {
    name: "VIP Elite",
    price: "50 AP COIN",
    benefits: ["Toate de la Advanced", "Skin premium", "Acces la avioane VIP"],
  },
  {
    name: "VIP Ultimate",
    price: "100 AP COIN",
    benefits: ["Toate de la Elite", "Mașină unică", "Acces total pe server"],
  },
];

export default function Vip({ isOpen, onClose }: VipProps) {
  const [activeTab, setActiveTab] = useState("vip");
  const [currentPackage, setCurrentPackage] = useState(0);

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

  const nextPackage = () => {
    setCurrentPackage((prev) => (prev + 1) % packages.length);
  };

  const prevPackage = () => {
    setCurrentPackage((prev) => (prev === 0 ? packages.length - 1 : prev - 1));
  };

  const renderContent = () => {
    switch (activeTab) {
      case "vip":
        const pkg = packages[currentPackage];
        return (
          <div className="vip-content">
            <div className="vip-header">
              <div className="vip-price">{pkg.price}</div>
              <div className="vip-arrows">
                <button className="arrow-btn" onClick={prevPackage}>
                  <img src={ArrowLeft} alt="left" className="arrow-img" />
                </button>
                <button className="arrow-btn" onClick={nextPackage}>
                  <img src={ArrowRight} alt="right" className="arrow-img" />
                </button>
              </div>
            </div>

            <div className="vip-package">
              <h2>{pkg.name}</h2>
              <ul className="vip-list">
                {pkg.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="vip-actions">
                <button className="buy-btn">Cumpără acum</button>
                <p className="disclaimer">
                  *{pkg.price} vor fi retrași automat la apăsarea acestui buton.
                </p>
              </div>
            </div>
          </div>
        );

      case "sanctiuni":
        return (
          <div className="vip-content">
            <h2>Sancțiuni</h2>
            <p>
              Aici vor fi afișate informațiile despre sancțiunile jucătorilor.
            </p>
          </div>
        );

      case "casa":
        return (
          <div className="vip-content">
            <h2>Întreținere casă</h2>
            <p>Detalii despre costurile și întreținerea casei tale în joc.</p>
          </div>
        );

      case "reset":
        return (
          <div className="vip-content">
            <h2>Resetare înfățișare</h2>
            <p>Opțiunea de a-ți reseta aspectul personajului.</p>
          </div>
        );

      case "telefon":
        return (
          <div className="vip-content">
            <h2>Număr telefon preferențial</h2>
            <p>Alege un număr de telefon special în joc.</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content vip-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="vip-container">
          {/* STÂNGA */}
          <div className="vip-sidebar">
            <button
              className={`vip-btn ${activeTab === "vip" ? "active" : ""}`}
              onClick={() => setActiveTab("vip")}
            >
              Pachete VIP
            </button>
            <button
              className={`vip-btn ${activeTab === "sanctiuni" ? "active" : ""}`}
              onClick={() => setActiveTab("sanctiuni")}
            >
              Sancțiuni
            </button>
            <button
              className={`vip-btn ${activeTab === "casa" ? "active" : ""}`}
              onClick={() => setActiveTab("casa")}
            >
              Întreținere casă
            </button>
            <button
              className={`vip-btn ${activeTab === "reset" ? "active" : ""}`}
              onClick={() => setActiveTab("reset")}
            >
              Resetare înfățișare
            </button>
            <button
              className={`vip-btn ${activeTab === "telefon" ? "active" : ""}`}
              onClick={() => setActiveTab("telefon")}
            >
              Număr telefon preferențial
            </button>
          </div>

          {/* DREAPTA */}
          <div className="vip-main">{renderContent()}</div>
        </div>
      </div>
    </div>
  );
}
