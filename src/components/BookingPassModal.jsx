import React, { useState, useEffect } from "react";
import {
  X,
  Navigation,
  QrCode,
  ShieldCheck,
  MapPin,
  Clock,
  Car,
  Compass,
  PhoneCall,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Share2
} from "lucide-react";

import confetti from "canvas-confetti";

export default function BookingPassModal({
  booking,
  onUpdateBooking,
  onClose,
  onShowDirectionsOnMap
}) {
  const [activeTab, setActiveTab] = useState("qr_pass");
  const [navStepIndex, setNavStepIndex] = useState(0);
  const [hasArrived, setHasArrived] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState((booking?.hours || 2) * 3600 - 120);

  if (!booking) return null;

  const isCheckedIn = Boolean(booking.checkedIn);

  // Live countdown timer for parking duration
  useEffect(() => {
    if (!isCheckedIn) return;
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isCheckedIn]);

  const formatCountdown = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleExtendParking = () => {
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.6 }
    });
    setSecondsRemaining((prev) => prev + 1800);
    if (onUpdateBooking) {
      onUpdateBooking({
        ...booking,
        hours: (booking.hours || 2) + 0.5
      });
    }
  };

  const handleSimulateHostScan = () => {
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.55 }
    });
    if (onUpdateBooking) {
      onUpdateBooking({
        ...booking,
        checkedIn: true,
        checkedInAt: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      });
    }
  };

  const handleResetScan = () => {
    if (onUpdateBooking) {
      onUpdateBooking({
        ...booking,
        checkedIn: false,
        checkedInAt: null
      });
    }
  };

  const { spot, event, hours, totalPaid, bookingCode, bookedAt, buyerCar, buyerPlate, buyerName } = booking;

  const navigationSteps = [
    {
      instruction: "Head South on S Michigan Ave toward E 16th St",
      distance: "0.4 mi",
      lane: "Keep right at the fork"
    },
    {
      instruction: `Turn right onto ${spot.shortAddress}`,
      distance: "200 ft",
      lane: "Residential driveway access on right"
    },
    {
      instruction: `Arrived at ${spot.shortAddress}`,
      distance: "Spot #1 (Right Side)",
      lane: "Pull in forward past sidewalk • Spot #1 ready"
    }
  ];

  const handleNextStep = () => {
    if (navStepIndex < navigationSteps.length - 1) {
      setNavStepIndex((prev) => prev + 1);
      if (navStepIndex + 1 === navigationSteps.length - 1) {
        setHasArrived(true);
      }
    }
  };

  const handlePrevStep = () => {
    if (navStepIndex > 0) {
      setNavStepIndex((prev) => prev - 1);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2200,
        background: "rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        animation: "fadeIn 0.2s ease-out"
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "414px",
          margin: "0 auto",
          maxHeight: "90vh",
          background: "#16181E",
          color: "#F5F5F7",
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
          overflowY: "auto",
          paddingBottom: "32px",
          position: "relative",
          boxShadow: "0 -8px 32px rgba(0,0,0,0.4)",
          animation: "slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* iOS Handle */}
        <div style={{ display: "flex", justifyContent: "center", paddingTop: "10px", paddingBottom: "4px" }}>
          <div style={{ width: "36px", height: "4px", background: "rgba(255,255,255,0.2)", borderRadius: "2px" }} />
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "12px",
            right: "16px",
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.12)",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#FFFFFF"
          }}
        >
          <X size={15} />
        </button>

        {/* Header Tabs: Drive | Dashboard Card | QR Pass */}
        <div style={{ padding: "12px 18px 0 18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                background: isCheckedIn ? "#2E7D32" : "#1B5E20",
                color: isCheckedIn ? "#FFFFFF" : "#A5D6A7",
                padding: "2px 8px",
                borderRadius: "6px",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px"
              }}
            >
              {isCheckedIn && <CheckCircle size={11} />}
              <span>{isCheckedIn ? "Checked In & Parked" : "Confirmed"}</span>
            </span>
            <span style={{ fontSize: "11px", color: "#8E8E93", fontFamily: "var(--font-mono)" }}>
              #{bookingCode}
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              background: "rgba(255,255,255,0.06)",
              padding: "3px",
              borderRadius: "10px",
              gap: "2px",
              marginBottom: "16px"
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTab("directions")}
              style={{
                border: "none",
                background: activeTab === "directions" ? "#0071E3" : "transparent",
                color: activeTab === "directions" ? "#FFFFFF" : "#8E8E93",
                padding: "7px 4px",
                borderRadius: "8px",
                fontSize: "11px",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
                cursor: "pointer"
              }}
            >
              <Navigation size={12} />
              <span>Drive</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("permit_card")}
              style={{
                border: "none",
                background: activeTab === "permit_card" ? "#0071E3" : "transparent",
                color: activeTab === "permit_card" ? "#FFFFFF" : "#8E8E93",
                padding: "7px 4px",
                borderRadius: "8px",
                fontSize: "11px",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
                cursor: "pointer"
              }}
            >
              <Car size={12} />
              <span>Permit Card</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("qr_pass")}
              style={{
                border: "none",
                background: activeTab === "qr_pass" ? "#0071E3" : "transparent",
                color: activeTab === "qr_pass" ? "#FFFFFF" : "#8E8E93",
                padding: "7px 4px",
                borderRadius: "8px",
                fontSize: "11px",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
                cursor: "pointer"
              }}
            >
              <QrCode size={12} />
              <span>QR Pass</span>
            </button>
          </div>
        </div>

        {/* TAB 1: GPS DRIVING DIRECTIONS */}
        {activeTab === "directions" && (
          <div style={{ padding: "0 18px" }}>
            {/* CarPlay / Apple Maps Style HUD Banner */}
            <div
              style={{
                background: "#232730",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px",
                padding: "16px",
                marginBottom: "14px"
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "#0071E3",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0
                  }}
                >
                  <Navigation size={20} color="#FFFFFF" style={{ transform: "rotate(45deg)" }} />
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#FFFFFF", lineHeight: 1.3 }}>
                    {navigationSteps[navStepIndex].instruction}
                  </div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#38BDF8", marginTop: "3px" }}>
                    {navigationSteps[navStepIndex].distance}
                  </div>
                  <div style={{ fontSize: "11px", color: "#8E8E93", marginTop: "2px" }}>
                    {navigationSteps[navStepIndex].lane}
                  </div>
                </div>
              </div>

              {/* Progress Line */}
              <div style={{ display: "flex", gap: "4px", marginTop: "14px" }}>
                {navigationSteps.map((_, idx) => (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      height: "3px",
                      borderRadius: "2px",
                      background: idx <= navStepIndex ? "#0071E3" : "rgba(255,255,255,0.12)"
                    }}
                  />
                ))}
              </div>

              {/* Turn Step Controls */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px", gap: "8px" }}>
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={navStepIndex === 0}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    color: navStepIndex === 0 ? "rgba(255,255,255,0.25)" : "#FFFFFF",
                    border: "none",
                    borderRadius: "8px",
                    padding: "6px 12px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: navStepIndex === 0 ? "not-allowed" : "pointer"
                  }}
                >
                  ← Prev Turn
                </button>

                <span style={{ fontSize: "11px", color: "#8E8E93" }}>
                  Step {navStepIndex + 1} of {navigationSteps.length}
                </span>

                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={navStepIndex === navigationSteps.length - 1}
                  style={{
                    background: navStepIndex === navigationSteps.length - 1 ? "rgba(255,255,255,0.08)" : "#0071E3",
                    color: navStepIndex === navigationSteps.length - 1 ? "rgba(255,255,255,0.25)" : "#FFFFFF",
                    border: "none",
                    borderRadius: "8px",
                    padding: "6px 12px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: navStepIndex === navigationSteps.length - 1 ? "not-allowed" : "pointer"
                  }}
                >
                  {navStepIndex === navigationSteps.length - 2 ? "Arrive at Driveway →" : "Next Turn →"}
                </button>
              </div>

              {/* Arrival Callout if reached destination */}
              {navStepIndex === navigationSteps.length - 1 && (
                <div
                  style={{
                    marginTop: "12px",
                    background: "#1B5E20",
                    borderRadius: "10px",
                    padding: "10px 12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <CheckCircle size={18} color="#A5D6A7" />
                    <div>
                      <div style={{ fontSize: "12px", fontWeight: 700, color: "#FFFFFF" }}>
                        You're at Marcus's Driveway!
                      </div>
                      <div style={{ fontSize: "10px", color: "#C8E6C9" }}>
                        Pull into Spot #1 • Ready to verify pass
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("qr_pass")}
                    style={{
                      background: "#FFFFFF",
                      color: "#1B5E20",
                      border: "none",
                      borderRadius: "6px",
                      padding: "5px 9px",
                      fontSize: "11px",
                      fontWeight: 700,
                      cursor: "pointer",
                      whiteSpace: "nowrap"
                    }}
                  >
                    Open QR Pass
                  </button>
                </div>
              )}
            </div>

            {/* Destination Info Card */}
            <div
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "12px",
                padding: "12px",
                marginBottom: "14px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                <div style={{ fontSize: "12px", fontWeight: 600, color: "#F5F5F7" }}>
                  Driveway Destination
                </div>
                <span style={{ fontSize: "11px", color: "#38BDF8", fontWeight: 500 }}>
                  4 mins remaining
                </span>
              </div>

              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <img
                  src={spot.image}
                  alt={spot.title}
                  style={{ width: "48px", height: "48px", borderRadius: "8px", objectFit: "cover" }}
                />
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>{spot.shortAddress}</div>
                  <div style={{ fontSize: "11px", color: "#8E8E93" }}>Host: {spot.host.name}</div>
                  <div style={{ fontSize: "11px", color: "#FF9500" }}>
                    {spot.walkTimeMin} min walk to {event?.venue}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              <button
                type="button"
                onClick={() => setActiveTab("permit_card")}
                style={{
                  background: "#2E7D32",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "10px",
                  padding: "11px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px"
                }}
              >
                <CheckCircle size={14} />
                <span>Show Dashboard Card</span>
              </button>

              <button
                type="button"
                onClick={onShowDirectionsOnMap}
                style={{
                  background: "#0071E3",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "10px",
                  padding: "11px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px"
                }}
              >
                <Compass size={14} />
                <span>View Full Map</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: DASHBOARD PARKING PERMIT */}
        {activeTab === "permit_card" && (
          <div style={{ padding: "0 18px" }}>
            {/* Clean Official Parking Placard */}
            <div
              style={{
                background: "#FFFFFF",
                color: "#1D1D1F",
                borderRadius: "16px",
                padding: "16px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                position: "relative"
              }}
            >
              {/* Top Banner */}
              <div
                style={{
                  background: "#1D1D1F",
                  color: "#FFFFFF",
                  margin: "-16px -16px 12px -16px",
                  padding: "8px 12px",
                  textAlign: "center",
                  borderTopLeftRadius: "16px",
                  borderTopRightRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px"
                }}
              >
                <ShieldCheck size={14} color="#34C759" />
                <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase" }}>
                  Park Cure • Authorized Private Parking Permit
                </span>
              </div>

              {isCheckedIn && (
                <div
                  style={{
                    background: "#E8F5E9",
                    color: "#1B5E20",
                    fontSize: "11px",
                    fontWeight: 600,
                    padding: "6px 10px",
                    borderRadius: "6px",
                    marginBottom: "10px",
                    textAlign: "center",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "5px"
                  }}
                >
                  <CheckCircle size={13} color="#2E7D32" />
                  <span>Host Verified • Parked in Spot #1</span>
                </div>
              )}

              {/* License Plate Display */}
              <div
                style={{
                  background: "#F5F5F7",
                  border: "1px solid rgba(0, 0, 0, 0.08)",
                  borderRadius: "10px",
                  padding: "10px",
                  textAlign: "center",
                  marginBottom: "12px"
                }}
              >
                <div style={{ fontSize: "9px", fontWeight: 700, color: "#6E6E73", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Authorized Vehicle
                </div>
                <div style={{ fontSize: "20px", fontWeight: 800, color: "#1D1D1F", letterSpacing: "1px", fontFamily: "var(--font-mono)", margin: "3px 0" }}>
                  {buyerPlate || "IL • CHI-8921"}
                </div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "#0071E3" }}>
                  {buyerCar || "2024 Silver Subaru Outback"}
                </div>
                <div style={{ fontSize: "10px", color: "#86868B" }}>
                  Driver: {buyerName || "Alex Miller"}
                </div>
              </div>

              {/* Permit Details */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", fontSize: "11px", marginBottom: "12px", background: "#F5F5F7", padding: "10px", borderRadius: "8px" }}>
                <div>
                  <span style={{ color: "#6E6E73" }}>Address:</span>
                  <div style={{ fontWeight: 600, color: "#1D1D1F" }}>{spot.shortAddress}</div>
                </div>
                <div>
                  <span style={{ color: "#6E6E73" }}>Event:</span>
                  <div style={{ fontWeight: 600, color: "#1D1D1F" }}>{event?.venue}</div>
                </div>
                <div>
                  <span style={{ color: "#6E6E73" }}>Designated Slot:</span>
                  <div style={{ fontWeight: 600 }}>Spot #1 (Right Side)</div>
                </div>
                <div>
                  <span style={{ color: "#6E6E73" }}>Host Approval:</span>
                  <div style={{ fontWeight: 600 }}>{spot.host.name}</div>
                </div>
              </div>

              {/* Legal Notice */}
              <div
                style={{
                  padding: "8px 10px",
                  background: "#F5F5F7",
                  borderRadius: "8px",
                  fontSize: "9px",
                  color: "#6E6E73",
                  lineHeight: 1.4
                }}
              >
                <b>TOW OPERATORS NOTICE:</b> This vehicle is authorized under City of Chicago private parking regulations. The registered property owner has granted parking permission for this vehicle.
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              <button
                type="button"
                onClick={() => alert("Permit saved to photos & lock screen.")}
                style={{
                  background: "#2E7D32",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "10px",
                  padding: "10px",
                  fontSize: "11px",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "5px"
                }}
              >
                <CheckCircle size={13} />
                <span>Save to Photos</span>
              </button>

              <button
                type="button"
                onClick={() => alert(`Connecting to host ${spot.host.name} at ${spot.host.phone1}...`)}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "10px",
                  padding: "10px",
                  fontSize: "11px",
                  fontWeight: 500,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "5px"
                }}
              >
                <PhoneCall size={13} />
                <span>Call Host</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: QR CHECK-IN PASS */}
        {activeTab === "qr_pass" && (
          <div style={{ padding: "0 18px" }}>
            {/* Apple Wallet Style Card */}
            <div
              style={{
                background: "#FFFFFF",
                color: "#1D1D1F",
                borderRadius: "16px",
                padding: "18px",
                textAlign: "center",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)"
              }}
            >
              {/* Header */}
              <div style={{ borderBottom: "1px dashed rgba(0,0,0,0.15)", paddingBottom: "12px", marginBottom: "12px" }}>
                <div style={{ fontSize: "10px", fontWeight: 700, color: "#0071E3", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Park Cure Event Pass
                </div>
                <div style={{ fontSize: "16px", fontWeight: 700, marginTop: "2px" }}>
                  {event?.venue}
                </div>
                <div style={{ fontSize: "11px", color: "#6E6E73" }}>
                  {event?.name}
                </div>
              </div>

              {/* Verified Status Banner when scanned */}
              {isCheckedIn && (
                <div
                  style={{
                    background: "#E8F5E9",
                    border: "1px solid #A5D6A7",
                    borderRadius: "10px",
                    padding: "8px 10px",
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    textAlign: "left"
                  }}
                >
                  <CheckCircle size={16} color="#2E7D32" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "#1B5E20" }}>
                      Verified by Host • Spot #1 Active
                    </div>
                    <div style={{ fontSize: "10px", color: "#2E7D32" }}>
                      Checked in at {booking.checkedInAt || "1:42 PM"} • {spot.host.name} confirmed
                    </div>
                  </div>
                </div>
              )}

              {/* Live Expiration Countdown */}
              {isCheckedIn && (
                <div
                  style={{
                    background: "#F5F5F7",
                    borderRadius: "10px",
                    padding: "8px 12px",
                    marginBottom: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                  }}
                >
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: "9px", color: "#6E6E73", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      Time Remaining
                    </div>
                    <div style={{ fontSize: "15px", fontWeight: 800, color: "#1D1D1F", fontFamily: "var(--font-mono)" }}>
                      {formatCountdown(secondsRemaining)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleExtendParking}
                    style={{
                      background: "#0071E3",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "6px",
                      padding: "5px 9px",
                      fontSize: "10px",
                      fontWeight: 600,
                      cursor: "pointer"
                    }}
                  >
                    +30m Extra
                  </button>
                </div>
              )}

              {/* Scannable QR Matrix */}
              <div
                style={{
                  position: "relative",
                  display: "inline-block",
                  padding: "12px",
                  background: isCheckedIn ? "#F0FDF4" : "#F5F5F7",
                  border: isCheckedIn ? "2px solid #2E7D32" : "1px solid rgba(0, 0, 0, 0.08)",
                  borderRadius: "12px",
                  marginBottom: "10px"
                }}
              >
                <svg width="150" height="150" viewBox="0 0 100 100" style={{ display: "block" }}>
                  <rect x="5" y="5" width="26" height="26" rx="4" fill="#1D1D1F" />
                  <rect x="10" y="10" width="16" height="16" rx="2" fill="#FFFFFF" />
                  <rect x="14" y="14" width="8" height="8" fill="#1D1D1F" />

                  <rect x="69" y="5" width="26" height="26" rx="4" fill="#1D1D1F" />
                  <rect x="74" y="10" width="16" height="16" rx="2" fill="#FFFFFF" />
                  <rect x="78" y="14" width="8" height="8" fill="#1D1D1F" />

                  <rect x="5" y="69" width="26" height="26" rx="4" fill="#1D1D1F" />
                  <rect x="10" y="74" width="16" height="16" rx="2" fill="#FFFFFF" />
                  <rect x="14" y="78" width="8" height="8" fill="#1D1D1F" />

                  <rect x="36" y="8" width="6" height="6" fill="#1D1D1F" />
                  <rect x="46" y="8" width="8" height="6" fill="#1D1D1F" />
                  <rect x="58" y="8" width="6" height="6" fill="#1D1D1F" />

                  <rect x="36" y="20" width="12" height="6" fill="#1D1D1F" />
                  <rect x="52" y="20" width="10" height="6" fill="#1D1D1F" />

                  <rect x="8" y="36" width="6" height="10" fill="#1D1D1F" />
                  <rect x="20" y="36" width="8" height="6" fill="#1D1D1F" />
                  <rect x="34" y="36" width="18" height="18" rx="3" fill="#0071E3" />
                  <text x="43" y="49" fill="#FFF" fontSize="11" fontWeight="bold" textAnchor="middle">P</text>

                  <rect x="58" y="36" width="8" height="10" fill="#1D1D1F" />
                  <rect x="72" y="36" width="14" height="6" fill="#1D1D1F" />

                  <rect x="8" y="52" width="14" height="6" fill="#1D1D1F" />
                  <rect x="26" y="52" width="6" height="10" fill="#1D1D1F" />
                  <rect x="58" y="52" width="12" height="6" fill="#1D1D1F" />
                  <rect x="76" y="52" width="14" height="10" fill="#1D1D1F" />

                  <rect x="36" y="68" width="8" height="8" fill="#1D1D1F" />
                  <rect x="48" y="68" width="10" height="6" fill="#1D1D1F" />
                  <rect x="62" y="68" width="8" height="12" fill="#1D1D1F" />
                  <rect x="74" y="68" width="16" height="6" fill="#1D1D1F" />

                  <rect x="36" y="82" width="14" height="6" fill="#1D1D1F" />
                  <rect x="54" y="82" width="10" height="8" fill="#1D1D1F" />
                  <rect x="68" y="82" width="20" height="6" fill="#1D1D1F" />
                </svg>

                {isCheckedIn && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(232, 245, 233, 0.85)",
                      borderRadius: "10px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "4px"
                    }}
                  >
                    <CheckCircle size={36} color="#2E7D32" />
                    <span style={{ fontSize: "11px", fontWeight: 800, color: "#1B5E20", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      Scanned & Verified
                    </span>
                  </div>
                )}

                <div style={{ fontSize: "10px", fontWeight: 600, color: isCheckedIn ? "#2E7D32" : "#8E8E93", marginTop: "4px" }}>
                  {isCheckedIn ? "Pass Validated" : "Scan Upon Arrival"}
                </div>
              </div>

              {/* Pass Data Table */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", textAlign: "left", background: "#F5F5F7", padding: "8px 10px", borderRadius: "8px", fontSize: "11px", marginBottom: "12px" }}>
                <div>
                  <span style={{ color: "#6E6E73" }}>Location:</span>
                  <div style={{ fontWeight: 600 }}>{spot.shortAddress}</div>
                </div>
                <div>
                  <span style={{ color: "#6E6E73" }}>Duration:</span>
                  <div style={{ fontWeight: 600 }}>{hours} Hours Reserved</div>
                </div>
                <div>
                  <span style={{ color: "#6E6E73" }}>Vehicle:</span>
                  <div style={{ fontWeight: 600 }}>{buyerPlate || "CHI-8921"}</div>
                </div>
                <div>
                  <span style={{ color: "#6E6E73" }}>Host:</span>
                  <div style={{ fontWeight: 600 }}>{spot.host.name}</div>
                </div>
              </div>

              {/* Buyer Side Demo Controls for Scanning */}
              <div>
                {!isCheckedIn ? (
                  <button
                    type="button"
                    onClick={handleSimulateHostScan}
                    style={{
                      width: "100%",
                      background: "#1D1D1F",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "10px",
                      padding: "11px",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px"
                    }}
                  >
                    <CheckCircle size={14} color="#34C759" />
                    <span>Simulate Host Scanned QR</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetScan}
                    style={{
                      width: "100%",
                      background: "#F5F5F7",
                      color: "#6E6E73",
                      border: "1px solid rgba(0,0,0,0.1)",
                      borderRadius: "10px",
                      padding: "8px",
                      fontSize: "11px",
                      fontWeight: 500,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "5px"
                    }}
                  >
                    <span>Reset to Unscanned (Demo)</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
