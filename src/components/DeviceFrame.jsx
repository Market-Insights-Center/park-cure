import React, { useState, useEffect } from "react";
import {
  Wifi,
  Battery,
  Maximize2,
  Minimize2,
  RotateCcw,
  Navigation,
  Car,
  Home
} from "lucide-react";

export default function DeviceFrame({
  children,
  role,
  setRole,
  onResetData,
  activeBooking,
  onOpenBookingPass
}) {
  const [currentTime, setCurrentTime] = useState("9:41");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="desktop-stage">
      {/* Top Professional Tester Toolbar */}
      <header className="demo-topbar">
        <div className="demo-brand">
          <div className="brand-badge-p">P</div>
          <div className="brand-titles">
            <h1>Park Cure</h1>
            <p>Chicago Private Driveway Parking</p>
          </div>
        </div>

        {/* Native iOS Style Role Segmented Control */}
        <div className="role-segmented-control">
          <button
            type="button"
            className={`role-segment-btn ${role === "buyer" ? "active" : ""}`}
            onClick={() => setRole("buyer")}
          >
            <Car size={13} />
            <span>Driver View</span>
          </button>

          <button
            type="button"
            className={`role-segment-btn ${role === "seller" ? "active" : ""}`}
            onClick={() => setRole("seller")}
          >
            <Home size={13} />
            <span>Host Hub</span>
          </button>
        </div>

        {/* Device Controls */}
        <div className="toolbar-actions">
          <button
            type="button"
            className="tool-btn"
            onClick={onResetData}
            title="Reset reservation state"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            className="tool-btn"
            onClick={() => setIsFullscreen(!isFullscreen)}
            title="Toggle device mockup"
          >
            {isFullscreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
            <span>{isFullscreen ? "iPhone" : "Expand"}</span>
          </button>
        </div>
      </header>

      {/* iPhone 16 Pro Frame */}
      <div className={`iphone-frame-wrapper ${isFullscreen ? "fullscreen-mode" : "frame-mode"}`}>
        <div className="iphone-screen">
          {/* iOS Status Bar */}
          <div className="ios-status-bar">
            <span className="status-time">{currentTime}</span>

            {/* Dynamic Island */}
            <div
              className="dynamic-island"
              onClick={() => setIslandExpanded(!islandExpanded)}
              style={{ cursor: "pointer" }}
            >
              <div className="island-camera" />
              {activeBooking ? (
                <div className="island-status">
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: activeBooking.checkedIn ? "#34C759" : "#0071E3"
                    }}
                  />
                  <span>
                    {activeBooking.checkedIn ? "Parked • Spot #1" : "4m away"}
                  </span>
                </div>
              ) : (
                <div style={{ fontSize: "10px", color: "#8E8E93", fontWeight: 600 }}>
                  Park Cure
                </div>
              )}
            </div>

            <div className="status-icons">
              <span style={{ fontSize: "11px", fontWeight: 600 }}>5G</span>
              <Wifi size={13} strokeWidth={2.2} />
              <Battery size={16} strokeWidth={2.2} />
            </div>
          </div>

          {/* Dynamic Island Expanded Live Activity Banner Overlay */}
          {islandExpanded && activeBooking && (
            <div
              style={{
                position: "absolute",
                top: "14px",
                left: "14px",
                right: "14px",
                background: "#000000",
                color: "#FFFFFF",
                borderRadius: "28px",
                padding: "14px 18px",
                zIndex: 1100,
                boxShadow: "0 12px 36px rgba(0,0,0,0.6)",
                border: "1px solid rgba(255,255,255,0.12)",
                animation: "fadeIn 0.2s ease-out"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: activeBooking.checkedIn ? "#1B5E20" : "#0071E3",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {activeBooking.checkedIn ? (
                      <Car size={16} color="#FFFFFF" />
                    ) : (
                      <Navigation size={16} color="#FFFFFF" />
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 700 }}>
                      {activeBooking.spot.shortAddress}
                    </div>
                    <div style={{ fontSize: "11px", color: activeBooking.checkedIn ? "#34C759" : "#38BDF8", fontWeight: 600 }}>
                      {activeBooking.checkedIn ? "Host Verified • Spot #1 Active" : "Navigating • 4 min remaining"}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIslandExpanded(false);
                  }}
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "none",
                    borderRadius: "50%",
                    width: "22px",
                    height: "22px",
                    color: "#FFFFFF",
                    fontSize: "11px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  ✕
                </button>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "#8E8E93", background: "rgba(255,255,255,0.06)", padding: "6px 10px", borderRadius: "8px", marginBottom: "10px" }}>
                <span>Vehicle: <strong style={{ color: "#FFF" }}>{activeBooking.buyerPlate || "CHI-8921"}</strong></span>
                <span>Host: <strong style={{ color: "#FFF" }}>{activeBooking.spot.host.name}</strong></span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setIslandExpanded(false);
                    if (onOpenBookingPass) onOpenBookingPass();
                  }}
                  style={{
                    background: "#0071E3",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "10px",
                    padding: "8px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  View Pass & Permit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert(`Calling host ${activeBooking.spot.host.name} at ${activeBooking.spot.host.phone1}...`);
                  }}
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "10px",
                    padding: "8px",
                    fontSize: "11px",
                    fontWeight: 500,
                    cursor: "pointer"
                  }}
                >
                  Call Host
                </button>
              </div>
            </div>
          )}

          {/* App Content */}
          <div className="app-viewport">
            {children}
          </div>

          {/* iOS Home Indicator */}
          <div className="ios-home-indicator" />
        </div>
      </div>
    </div>
  );
}
