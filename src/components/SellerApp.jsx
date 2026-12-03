import React, { useState } from "react";
import {
  DollarSign,
  QrCode,
  PlusCircle,
  Car,
  CheckCircle,
  Camera,
  ShieldCheck,
  Clock,
  MapPin,
  TrendingUp,
  Phone,
  MessageCircle,
  X
} from "lucide-react";
import confetti from "canvas-confetti";

export default function SellerApp({
  spots,
  onAddNewSpot,
  events,
  activeBooking,
  onUpdateBooking
}) {
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [manualCode, setManualCode] = useState("");
  const [isListingModalOpen, setIsListingModalOpen] = useState(false);
  const [completedCountDelta, setCompletedCountDelta] = useState(0);
  const [earningsDelta, setEarningsDelta] = useState(0);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Listing creation state
  const [newSpotEvent, setNewSpotEvent] = useState(events[0]?.id || "soldier-field-bears");
  const [newSpotAddress, setNewSpotAddress] = useState("3712 N Clark St");
  const [newSpotRate, setNewSpotRate] = useState(18);
  const [newSpotFlat, setNewSpotFlat] = useState(45);
  const [newSpotType, setNewSpotType] = useState("Private Paved Double Driveway");
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const drivewayPhotos = [
    "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80"
  ];

  const handleSimulateScan = () => {
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.5 }
    });

    const nowTime = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

    setScanResult({
      status: "VERIFIED",
      driver: activeBooking?.buyerName || "Alex Miller",
      vehicle: activeBooking ? `${activeBooking.buyerCar} (${activeBooking.buyerPlate})` : "2024 Silver Subaru Outback (IL CHI-8921)",
      spot: "Spot #1 • 5276 W Street St",
      time: nowTime,
      duration: `${activeBooking?.hours || 2} Hours Reserved`
    });

    if (onUpdateBooking && activeBooking) {
      onUpdateBooking({
        ...activeBooking,
        checkedIn: true,
        checkedInAt: nowTime
      });
    }

    showToast("QR Verified! Driver Alex Miller parked in Spot #1.");
  };

  const handleQuickCheckIn = () => {
    confetti({
      particleCount: 35,
      spread: 45,
      origin: { y: 0.5 }
    });

    const nowTime = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

    if (onUpdateBooking && activeBooking) {
      onUpdateBooking({
        ...activeBooking,
        checkedIn: true,
        checkedInAt: nowTime
      });
    }

    setScanResult({
      status: "VERIFIED",
      driver: activeBooking?.buyerName || "Alex Miller",
      vehicle: activeBooking ? `${activeBooking.buyerCar} (${activeBooking.buyerPlate})` : "2024 Silver Subaru Outback (IL CHI-8921)",
      spot: "Spot #1 • 5276 W Street St",
      time: nowTime,
      duration: `${activeBooking?.hours || 2} Hours Reserved`
    });

    showToast("Host Quick Check-In confirmed! Spot #1 active.");
  };

  const handleCompleteDeparture = () => {
    confetti({
      particleCount: 35,
      spread: 45,
      origin: { y: 0.55 }
    });

    setCompletedCountDelta((prev) => prev + 1);
    setEarningsDelta((prev) => prev + 35.00);

    if (onUpdateBooking && activeBooking) {
      onUpdateBooking({
        ...activeBooking,
        checkedIn: false,
        checkedInAt: null,
        completed: true
      });
    }
    setScanResult(null);

    showToast("Trip completed! $35.00 added to your payouts. Spot #1 is now vacant.");
  };

  const handleManualVerification = () => {
    if (!manualCode.trim()) return;
    confetti({
      particleCount: 30,
      spread: 40,
      origin: { y: 0.5 }
    });

    const nowTime = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

    setScanResult({
      status: "MANUALLY_VERIFIED",
      driver: activeBooking?.buyerName || "Alex Miller",
      vehicle: activeBooking ? `${activeBooking.buyerCar} (${activeBooking.buyerPlate})` : "2024 Silver Subaru Outback (IL CHI-8921)",
      spot: "Spot #1 • 5276 W Street St",
      time: nowTime,
      feeApplied: "Manual license plate check verified"
    });

    if (onUpdateBooking && activeBooking) {
      onUpdateBooking({
        ...activeBooking,
        checkedIn: true,
        checkedInAt: nowTime
      });
    }

    showToast("License plate verified! Spot #1 active.");
  };

  const handleCreateListing = (e) => {
    e.preventDefault();
    const eventObj = events.find((ev) => ev.id === newSpotEvent);

    const newDriveway = {
      id: `spot-${Date.now()}`,
      eventId: newSpotEvent,
      title: `${newSpotType} near ${eventObj?.venue || "Event"}`,
      address: `${newSpotAddress}, Chicago, IL`,
      shortAddress: newSpotAddress,
      city: "Chicago, IL",
      coords: [
        eventObj.coords[0] + (Math.random() - 0.5) * 0.005,
        eventObj.coords[1] + (Math.random() - 0.5) * 0.005
      ],
      ratePerHour: Number(newSpotRate),
      eventFlatRate: Number(newSpotFlat),
      walkTimeMin: Math.floor(Math.random() * 4) + 4,
      distanceMiles: 0.25,
      isOptimal: false,
      rating: 5.0,
      reviewsCount: 1,
      spotType: newSpotType,
      maxVehicle: "All Standard SUVs & Sedans",
      amenities: ["Camera Monitored", "Paved & Level", "Host on Site"],
      image: drivewayPhotos[selectedPhotoIndex],
      host: {
        name: "Marcus Jenkins",
        badge: "Driveway Host",
        phone1: "(123) 456-7890",
        phone2: "(123) 576-0694",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        note: "Newly listed private driveway space for Chicago event parking."
      },
      status: "available"
    };

    onAddNewSpot(newDriveway);
    setIsListingModalOpen(false);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#F5F5F7", overflowY: "auto" }} className="custom-scroll">
      {/* Top Bar */}
      <div
        style={{
          padding: "10px 16px",
          background: "#FFFFFF",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#1D1D1F" }}>
              Host Hub
            </div>
            <div style={{ fontSize: "11px", color: "#6E6E73" }}>
              Marcus Jenkins • 5276 W Street St
            </div>
          </div>

          <button
            type="button"
            onClick={() => setScannerOpen(true)}
            style={{
              background: "#1D1D1F",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "8px",
              padding: "6px 11px",
              fontSize: "11px",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer"
            }}
          >
            <QrCode size={13} />
            <span>Scan Arrival</span>
          </button>
        </div>
      </div>

      {/* Host Content */}
      <div style={{ padding: "14px" }}>
        {/* Event Demand Alert */}
        <div
          style={{
            background: "#FFFFFF",
            border: "1px solid rgba(0, 0, 0, 0.08)",
            borderRadius: "12px",
            padding: "12px",
            marginBottom: "12px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#0071E3", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              High Event Demand
            </span>
            <span style={{ fontSize: "10px", color: "#6E6E73" }}>Soldier Field</span>
          </div>
          <div style={{ fontSize: "12px", fontWeight: 600, color: "#1D1D1F", lineHeight: 1.35 }}>
            Bears vs. Packers kickoff at 3:25 PM. South Loop private driveways are commanding $35–$45 flat rates.
          </div>
        </div>

        {/* Toast Banner */}
        {toastMessage && (
          <div
            style={{
              background: "#1D1D1F",
              color: "#FFFFFF",
              borderRadius: "10px",
              padding: "10px 14px",
              marginBottom: "12px",
              fontSize: "12px",
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              animation: "slideDown 0.2s ease-out"
            }}
          >
            <CheckCircle size={15} color="#34C759" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Host Earnings Overview */}
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: "14px",
            padding: "14px",
            border: "1px solid rgba(0, 0, 0, 0.08)",
            marginBottom: "12px"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <span style={{ fontSize: "11px", fontWeight: 600, color: "#6E6E73", textTransform: "uppercase" }}>
              Total Earnings
            </span>
            <span style={{ fontSize: "11px", color: "#34C759", fontWeight: 600, display: "flex", alignItems: "center", gap: "3px" }}>
              <TrendingUp size={12} /> +${(140 + earningsDelta).toFixed(0)} this week
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "12px" }}>
            <span style={{ fontSize: "28px", fontWeight: 700, color: "#1D1D1F", letterSpacing: "-0.5px" }}>
              ${(717.50 + earningsDelta).toFixed(2)}
            </span>
            <span style={{ fontSize: "11px", color: "#8E8E93" }}>
              {activeBooking && !activeBooking.completed ? `($${activeBooking.totalPaid || "35.00"} active reservation)` : "(All payouts cleared)"}
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            <div style={{ background: "#F5F5F7", padding: "8px 10px", borderRadius: "8px" }}>
              <div style={{ fontSize: "10px", color: "#6E6E73" }}>Completed Events</div>
              <div style={{ fontSize: "15px", fontWeight: 600, color: "#1D1D1F" }}>
                {24 + completedCountDelta} Bookings
              </div>
            </div>
            <div style={{ background: "#F5F5F7", padding: "8px 10px", borderRadius: "8px" }}>
              <div style={{ fontSize: "10px", color: "#6E6E73" }}>Host Rating</div>
              <div style={{ fontSize: "15px", fontWeight: 600, color: "#1D1D1F" }}>4.96 ★ (38)</div>
            </div>
          </div>
        </div>

        {/* Action: Add Listing */}
        <button
          type="button"
          onClick={() => setIsListingModalOpen(true)}
          style={{
            width: "100%",
            background: "#0071E3",
            color: "#FFFFFF",
            border: "none",
            borderRadius: "10px",
            padding: "11px 14px",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            marginBottom: "14px"
          }}
        >
          <PlusCircle size={14} />
          <span>List Another Driveway Space</span>
        </button>

        {/* Incoming Bookings */}
        <div style={{ marginBottom: "14px" }}>
          <div style={{ fontSize: "11px", fontWeight: 600, color: "#6E6E73", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>
            Today's Reserved Drivers
          </div>

          {activeBooking && !activeBooking.completed ? (
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "12px",
                padding: "12px",
                border: "1px solid rgba(0, 0, 0, 0.08)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "8px",
                      background: activeBooking.checkedIn ? "#E8F5E9" : "#F5F5F7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: activeBooking.checkedIn ? "#1B5E20" : "#0071E3"
                    }}
                  >
                    <Car size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#1D1D1F" }}>
                      {activeBooking.buyerName || "Alex Miller"}
                    </div>
                    <div style={{ fontSize: "11px", color: "#6E6E73" }}>
                      {activeBooking.buyerCar || "2024 Silver Subaru Outback"} • {activeBooking.buyerPlate || "CHI-8921"}
                    </div>
                  </div>
                </div>

                <span
                  style={{
                    background: activeBooking.checkedIn ? "#E8F5E9" : "#FFF8E1",
                    color: activeBooking.checkedIn ? "#1B5E20" : "#B78103",
                    fontSize: "10px",
                    fontWeight: 600,
                    padding: "2px 8px",
                    borderRadius: "6px"
                  }}
                >
                  {activeBooking.checkedIn ? `Parked • Checked in ${activeBooking.checkedInAt || "1:15 PM"}` : "ETA 4 min"}
                </span>
              </div>

              <div style={{ fontSize: "11px", color: "#6E6E73", display: "flex", gap: "10px", marginBottom: "10px" }}>
                <span>Spot #1 (Right Side)</span>
                <span>•</span>
                <span>{activeBooking.hours || 2} Hours Reserved</span>
                <span>•</span>
                <span>${activeBooking.totalPaid || "35.00"} Paid</span>
              </div>

              {activeBooking.checkedIn ? (
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    type="button"
                    onClick={handleCompleteDeparture}
                    style={{
                      flex: 1,
                      background: "#2E7D32",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
                      padding: "8px",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "5px"
                    }}
                  >
                    <CheckCircle size={12} />
                    <span>Check Out & Free Spot #1</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => alert(`Calling driver ${activeBooking.buyerName || "Alex Miller"} at (312) 555-0199...`)}
                    style={{
                      background: "#F5F5F7",
                      border: "none",
                      color: "#1D1D1F",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "11px",
                      fontWeight: 500,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px"
                    }}
                  >
                    <Phone size={11} color="#0071E3" />
                    <span>Call Driver</span>
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    type="button"
                    onClick={handleQuickCheckIn}
                    style={{
                      flex: 1,
                      background: "#0071E3",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
                      padding: "8px",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "5px"
                    }}
                  >
                    <CheckCircle size={12} />
                    <span>Quick Check-In</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setScannerOpen(true)}
                    style={{
                      background: "#1D1D1F",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "5px"
                    }}
                  >
                    <QrCode size={12} />
                    <span>Scan QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => alert(`Calling driver ${activeBooking.buyerName || "Alex Miller"} at (312) 555-0199...`)}
                    style={{
                      background: "#F5F5F7",
                      border: "none",
                      color: "#1D1D1F",
                      borderRadius: "8px",
                      padding: "8px 10px",
                      fontSize: "11px",
                      fontWeight: 500,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px"
                    }}
                  >
                    <Phone size={11} color="#0071E3" />
                    <span>Call</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "12px",
                padding: "16px",
                border: "1px dashed rgba(0, 0, 0, 0.15)",
                textAlign: "center"
              }}
            >
              <div style={{ fontSize: "12px", fontWeight: 600, color: "#1D1D1F" }}>
                All Spots Currently Vacant
              </div>
              <div style={{ fontSize: "11px", color: "#6E6E73", marginTop: "2px" }}>
                Waiting for incoming drivers for Soldier Field • Bears vs. Packers
              </div>
            </div>
          )}
        </div>

        {/* Active Spaces */}
        <div>
          <div style={{ fontSize: "11px", fontWeight: 600, color: "#6E6E73", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>
            Driveway Listings
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {spots
              .filter((s) => s.host.name.includes("Marcus"))
              .map((spot) => (
                <div
                  key={spot.id}
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "12px",
                    padding: "10px",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center"
                  }}
                >
                  <img
                    src={spot.image}
                    alt={spot.title}
                    style={{ width: "50px", height: "50px", borderRadius: "8px", objectFit: "cover" }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "12px", fontWeight: 600, color: "#1D1D1F" }}>
                      {spot.shortAddress}
                    </div>
                    <div style={{ fontSize: "11px", color: "#6E6E73" }}>
                      ${spot.ratePerHour}/hr • {spot.spotType}
                    </div>
                    <div style={{ fontSize: "10px", color: "#34C759", fontWeight: 600, marginTop: "2px" }}>
                      Active & Visible to Drivers
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* QR Scanner Modal */}
      {scannerOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 3000,
            background: "rgba(0, 0, 0, 0.6)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px"
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "360px",
              background: "#16181E",
              borderRadius: "20px",
              padding: "18px",
              color: "#F5F5F7",
              boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
              position: "relative"
            }}
          >
            <button
              onClick={() => {
                setScannerOpen(false);
                setScanResult(null);
              }}
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                background: "rgba(255,255,255,0.1)",
                border: "none",
                borderRadius: "50%",
                width: "28px",
                height: "28px",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer"
              }}
            >
              <X size={14} />
            </button>

            <div style={{ textAlign: "center", marginBottom: "12px" }}>
              <div style={{ fontSize: "14px", fontWeight: 600 }}>Driver QR Verification</div>
              <div style={{ fontSize: "11px", color: "#8E8E93" }}>
                Scan driver's event pass upon arrival
              </div>
            </div>

            {/* Viewfinder */}
            <div
              style={{
                position: "relative",
                width: "200px",
                height: "200px",
                margin: "0 auto 14px auto",
                background: "#000000",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid #2B303C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <div className="laser-beam" />
              <Camera size={36} color="rgba(255,255,255,0.2)" />

              <div style={{ position: "absolute", top: 10, left: 10, width: 16, height: 16, borderTop: "2px solid #34C759", borderLeft: "2px solid #34C759" }} />
              <div style={{ position: "absolute", top: 10, right: 10, width: 16, height: 16, borderTop: "2px solid #34C759", borderRight: "2px solid #34C759" }} />
              <div style={{ position: "absolute", bottom: 10, left: 10, width: 16, height: 16, borderBottom: "2px solid #34C759", borderLeft: "2px solid #34C759" }} />
              <div style={{ position: "absolute", bottom: 10, right: 10, width: 16, height: 16, borderBottom: "2px solid #34C759", borderRight: "2px solid #34C759" }} />
            </div>

            {scanResult ? (
              <div
                style={{
                  background: "#2E7D32",
                  color: "#FFFFFF",
                  borderRadius: "12px",
                  padding: "12px",
                  textAlign: "center",
                  marginBottom: "12px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px", fontSize: "13px", fontWeight: 600 }}>
                  <CheckCircle size={15} />
                  <span>Driver Verified</span>
                </div>
                <div style={{ fontSize: "11px", marginTop: "3px" }}>
                  {scanResult.driver} • {scanResult.vehicle}
                </div>
                <div style={{ fontSize: "10px", opacity: 0.9, marginTop: "2px" }}>
                  Checked In at {scanResult.time}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSimulateScan}
                style={{
                  width: "100%",
                  background: "#34C759",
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
                  gap: "6px",
                  marginBottom: "12px"
                }}
              >
                <span>Simulate Camera Scan</span>
              </button>
            )}

            {/* Manual Verification */}
            <div
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "10px",
                padding: "10px"
              }}
            >
              <div style={{ fontSize: "10px", fontWeight: 600, color: "#8E8E93", marginBottom: "6px" }}>
                Manual Plate Verification
              </div>
              <div style={{ display: "flex", gap: "6px" }}>
                <input
                  type="text"
                  placeholder="e.g. CHI-8921"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  style={{
                    flex: 1,
                    background: "rgba(0,0,0,0.3)",
                    border: "1px solid #2B303C",
                    borderRadius: "6px",
                    padding: "6px 8px",
                    color: "#FFFFFF",
                    fontSize: "11px",
                    outline: "none"
                  }}
                />
                <button
                  type="button"
                  onClick={handleManualVerification}
                  style={{
                    background: "#2B303C",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "6px",
                    padding: "6px 10px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  Verify
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Listing Modal */}
      {isListingModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 3000,
            background: "rgba(0, 0, 0, 0.4)",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center"
          }}
          onClick={() => setIsListingModalOpen(false)}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "414px",
              maxHeight: "88vh",
              background: "#FFFFFF",
              borderTopLeftRadius: "20px",
              borderTopRightRadius: "20px",
              overflowY: "auto",
              padding: "16px 16px 36px 16px",
              boxShadow: "0 -8px 30px rgba(0,0,0,0.15)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <div style={{ fontSize: "16px", fontWeight: 700, color: "#1D1D1F" }}>
                List Your Chicago Driveway
              </div>
              <button
                type="button"
                onClick={() => setIsListingModalOpen(false)}
                style={{ background: "#F5F5F7", border: "none", borderRadius: "50%", width: "28px", height: "28px", cursor: "pointer" }}
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleCreateListing} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div>
                <label style={{ fontSize: "10px", fontWeight: 600, color: "#6E6E73", display: "block", marginBottom: "3px" }}>
                  NEARBY VENUE
                </label>
                <select
                  value={newSpotEvent}
                  onChange={(e) => setNewSpotEvent(e.target.value)}
                  style={{
                    width: "100%",
                    background: "#F5F5F7",
                    border: "1px solid rgba(0,0,0,0.08)",
                    borderRadius: "8px",
                    padding: "8px 10px",
                    fontSize: "12px",
                    color: "#1D1D1F",
                    outline: "none"
                  }}
                >
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.venue} • {ev.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: "10px", fontWeight: 600, color: "#6E6E73", display: "block", marginBottom: "3px" }}>
                  STREET ADDRESS
                </label>
                <input
                  type="text"
                  value={newSpotAddress}
                  onChange={(e) => setNewSpotAddress(e.target.value)}
                  style={{
                    width: "100%",
                    background: "#F5F5F7",
                    border: "1px solid rgba(0,0,0,0.08)",
                    borderRadius: "8px",
                    padding: "8px 10px",
                    fontSize: "12px",
                    color: "#1D1D1F",
                    outline: "none"
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <div>
                  <label style={{ fontSize: "10px", fontWeight: 600, color: "#6E6E73", display: "block", marginBottom: "3px" }}>
                    HOURLY RATE ($)
                  </label>
                  <input
                    type="number"
                    value={newSpotRate}
                    onChange={(e) => setNewSpotRate(e.target.value)}
                    style={{
                      width: "100%",
                      background: "#F5F5F7",
                      border: "1px solid rgba(0,0,0,0.08)",
                      borderRadius: "8px",
                      padding: "8px 10px",
                      fontSize: "12px",
                      color: "#1D1D1F",
                      outline: "none"
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "10px", fontWeight: 600, color: "#6E6E73", display: "block", marginBottom: "3px" }}>
                    EVENT FLAT RATE ($)
                  </label>
                  <input
                    type="number"
                    value={newSpotFlat}
                    onChange={(e) => setNewSpotFlat(e.target.value)}
                    style={{
                      width: "100%",
                      background: "#F5F5F7",
                      border: "1px solid rgba(0,0,0,0.08)",
                      borderRadius: "8px",
                      padding: "8px 10px",
                      fontSize: "12px",
                      color: "#1D1D1F",
                      outline: "none"
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: "10px", fontWeight: 600, color: "#6E6E73", display: "block", marginBottom: "3px" }}>
                  PHOTO
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
                  {drivewayPhotos.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedPhotoIndex(idx)}
                      style={{
                        position: "relative",
                        height: "60px",
                        borderRadius: "8px",
                        overflow: "hidden",
                        border: selectedPhotoIndex === idx ? "2px solid #0071E3" : "1px solid rgba(0,0,0,0.08)",
                        cursor: "pointer"
                      }}
                    >
                      <img src={img} alt="Driveway" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                style={{
                  marginTop: "8px",
                  background: "#0071E3",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "10px",
                  padding: "12px",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                Publish Listing
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
