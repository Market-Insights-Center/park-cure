import React, { useState } from "react";
import {
  X,
  Phone,
  MessageSquare,
  ShieldCheck,
  Clock,
  MapPin,
  Car,
  Star,
  CheckCircle2,
  ChevronRight,
  CreditCard
} from "lucide-react";
import confetti from "canvas-confetti";
import { DEMO_BUYER } from "../data/mockData";

export default function SpotDetailModal({
  spot,
  selectedEvent,
  onClose,
  onReserveSuccess,
  selectedVehicle,
  onSelectVehicle,
  vehicles = []
}) {
  const [rentHours, setRentHours] = useState(2);
  const [paymentMethod, setPaymentMethod] = useState("APPLE_PAY");
  const [contactFeedback, setContactFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!spot) return null;

  const currentVeh = selectedVehicle || vehicles[0] || {
    name: DEMO_BUYER.car,
    plate: DEMO_BUYER.plate
  };

  const hourlyRate = spot.ratePerHour || 15;
  const baseCost = (hourlyRate * rentHours).toFixed(2);
  const municipalTax = "2.50";
  const grandTotal = (parseFloat(baseCost) + parseFloat(municipalTax)).toFixed(2);

  const handleCallOwner = (number) => {
    setContactFeedback({
      type: "call",
      text: `Calling host at ${number}...`
    });
    setTimeout(() => setContactFeedback(null), 3000);
  };

  const handleTextOwner = (number) => {
    setContactFeedback({
      type: "text",
      text: `Opening message thread with ${spot.host.name} (${number})...`
    });
    setTimeout(() => setContactFeedback(null), 3000);
  };

  const handleConfirmReservation = () => {
    setIsSubmitting(true);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      setIsSubmitting(false);
      onReserveSuccess({
        spot,
        event: selectedEvent,
        hours: rentHours,
        totalPaid: grandTotal,
        paymentMethod,
        bookingCode: `CHI-${Math.floor(100000 + Math.random() * 900000)}`,
        bookedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        buyerName: DEMO_BUYER.name,
        buyerCar: currentVeh.name,
        buyerPlate: currentVeh.plate,
        validUntil: `${rentHours} hours from check-in`,
        checkedIn: false,
        checkedInAt: null
      });
    }, 450);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        background: "rgba(0, 0, 0, 0.4)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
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
          maxHeight: "88vh",
          background: "#FFFFFF",
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
          overflowY: "auto",
          paddingBottom: "32px",
          position: "relative",
          boxShadow: "0 -8px 30px rgba(0,0,0,0.15)",
          animation: "slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* iOS Drag Handle */}
        <div style={{ display: "flex", justifyContent: "center", paddingTop: "10px", paddingBottom: "4px" }}>
          <div style={{ width: "36px", height: "4px", background: "#D1D1D6", borderRadius: "2px" }} />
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
            background: "#F5F5F7",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#6E6E73"
          }}
        >
          <X size={15} />
        </button>

        {/* Driveway Image */}
        <div style={{ position: "relative", height: "170px", width: "100%", overflow: "hidden" }}>
          <img
            src={spot.image}
            alt={spot.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              top: "10px",
              left: "12px",
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(4px)",
              color: "#FFFFFF",
              padding: "4px 8px",
              borderRadius: "6px",
              fontSize: "11px",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}
          >
            <Star size={12} fill="#FF9500" color="#FF9500" />
            <span>{spot.rating}</span>
            <span style={{ color: "#8E8E93" }}>({spot.reviewsCount})</span>
          </div>

          {spot.isOptimal && (
            <div
              style={{
                position: "absolute",
                bottom: "10px",
                left: "12px",
                background: "#1D1D1F",
                color: "#FFFFFF",
                padding: "3px 8px",
                borderRadius: "6px",
                fontSize: "10px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.5px"
              }}
            >
              Recommended Spot
            </div>
          )}
        </div>

        {/* Details Container */}
        <div style={{ padding: "16px" }}>
          {/* Address & Walking Distance */}
          <div style={{ marginBottom: "14px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1D1D1F", letterSpacing: "-0.3px" }}>
              {spot.shortAddress}
            </h2>
            <div style={{ fontSize: "12px", color: "#6E6E73", display: "flex", alignItems: "center", gap: "4px", marginTop: "3px" }}>
              <MapPin size={13} color="#0071E3" />
              <span>{spot.address}</span>
            </div>
            <div
              style={{
                marginTop: "8px",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "#F5F5F7",
                padding: "5px 10px",
                borderRadius: "8px",
                fontSize: "11px",
                fontWeight: 600,
                color: "#1D1D1F"
              }}
            >
              <span>{spot.walkTimeMin} min walk to {selectedEvent?.venue}</span>
              <span style={{ color: "#8E8E93" }}>•</span>
              <span style={{ color: "#0071E3" }}>{spot.maxVehicle}</span>
            </div>
          </div>

          {/* Registered Vehicle Confirmation & Switcher */}
          <div
            style={{
              background: "#F5F5F7",
              borderRadius: "12px",
              padding: "10px 12px",
              marginBottom: "14px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Car size={15} color="#0071E3" />
                <span style={{ fontSize: "10px", color: "#6E6E73", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Your Driving Vehicle
                </span>
              </div>
              <span style={{ fontSize: "10px", color: "#2E7D32", fontWeight: 700 }}>Tow Protected</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {vehicles.map((veh) => {
                const isCurrent = currentVeh.id === veh.id || currentVeh.plate === veh.plate;
                return (
                  <button
                    key={veh.id}
                    type="button"
                    onClick={() => onSelectVehicle && onSelectVehicle(veh)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      background: isCurrent ? "#FFFFFF" : "rgba(255,255,255,0.6)",
                      border: isCurrent ? "1.5px solid #0071E3" : "1px solid rgba(0,0,0,0.06)",
                      borderRadius: "8px",
                      padding: "7px 10px",
                      cursor: "pointer",
                      textAlign: "left"
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "12px", fontWeight: 600, color: "#1D1D1F" }}>
                        {veh.name}
                      </div>
                      <div style={{ fontSize: "10px", color: "#6E6E73" }}>
                        {veh.plate} • {veh.type}
                      </div>
                    </div>
                    {isCurrent ? (
                      <span style={{ fontSize: "10px", fontWeight: 700, color: "#0071E3", background: "#EBF5FF", padding: "2px 6px", borderRadius: "4px" }}>
                        Driving This Car
                      </span>
                    ) : (
                      <span style={{ fontSize: "10px", color: "#8E8E93" }}>
                        Select
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Host Contact Section */}
          <div
            style={{
              border: "1px solid rgba(0, 0, 0, 0.08)",
              borderRadius: "12px",
              padding: "10px 12px",
              marginBottom: "14px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <img
                  src={spot.host.avatar}
                  alt={spot.host.name}
                  style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover" }}
                />
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 600, color: "#1D1D1F" }}>
                    {spot.host.name}
                  </div>
                  <div style={{ fontSize: "10px", color: "#8E8E93" }}>
                    {spot.host.badge}
                  </div>
                </div>
              </div>
              <span style={{ fontSize: "10px", color: "#34C759", fontWeight: 600 }}>Active</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
              <button
                type="button"
                onClick={() => handleCallOwner(spot.host.phone1)}
                style={{
                  background: "#F5F5F7",
                  border: "none",
                  borderRadius: "8px",
                  padding: "7px 6px",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#1D1D1F",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "5px",
                  cursor: "pointer"
                }}
              >
                <Phone size={11} color="#0071E3" />
                <span>Call {spot.host.phone1}</span>
              </button>

              <button
                type="button"
                onClick={() => handleTextOwner(spot.host.phone2 || spot.host.phone1)}
                style={{
                  background: "#F5F5F7",
                  border: "none",
                  borderRadius: "8px",
                  padding: "7px 6px",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#1D1D1F",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "5px",
                  cursor: "pointer"
                }}
              >
                <MessageSquare size={11} color="#34C759" />
                <span>Text Host</span>
              </button>
            </div>

            {contactFeedback && (
              <div
                style={{
                  marginTop: "6px",
                  padding: "6px 8px",
                  background: "#EBF5FF",
                  borderRadius: "6px",
                  color: "#0071E3",
                  fontSize: "11px",
                  fontWeight: 500
                }}
              >
                {contactFeedback.text}
              </div>
            )}
          </div>

          {/* Duration Selector */}
          <div
            style={{
              background: "#F5F5F7",
              borderRadius: "12px",
              padding: "12px 14px",
              marginBottom: "14px"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <span style={{ fontSize: "11px", fontWeight: 600, color: "#6E6E73", textTransform: "uppercase" }}>
                Parking Duration
              </span>
              <span style={{ fontSize: "11px", color: "#1D1D1F", fontWeight: 600 }}>
                ${hourlyRate}/hr
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "#FFFFFF",
                borderRadius: "10px",
                padding: "6px 12px",
                border: "1px solid rgba(0, 0, 0, 0.06)"
              }}
            >
              <button
                type="button"
                onClick={() => setRentHours((prev) => Math.max(1, prev - 1))}
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "8px",
                  background: "#F5F5F7",
                  border: "none",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#1D1D1F",
                  cursor: "pointer"
                }}
              >
                −
              </button>

              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "20px", fontWeight: 700, color: "#1D1D1F", fontFamily: "var(--font-mono)" }}>
                  0{rentHours}:00
                </div>
                <div style={{ fontSize: "10px", color: "#86868B", fontWeight: 600 }}>
                  HOURS RESERVED
                </div>
              </div>

              <button
                type="button"
                onClick={() => setRentHours((prev) => Math.min(8, prev + 1))}
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "8px",
                  background: "#F5F5F7",
                  border: "none",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#1D1D1F",
                  cursor: "pointer"
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div style={{ marginBottom: "14px" }}>
            <div style={{ fontSize: "11px", fontWeight: 600, color: "#6E6E73", textTransform: "uppercase", marginBottom: "8px" }}>
              Payment Method
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              <button
                type="button"
                onClick={() => setPaymentMethod("APPLE_PAY")}
                style={{
                  border: paymentMethod === "APPLE_PAY" ? "2px solid #000000" : "1px solid rgba(0,0,0,0.1)",
                  background: paymentMethod === "APPLE_PAY" ? "#000000" : "#FFFFFF",
                  color: paymentMethod === "APPLE_PAY" ? "#FFFFFF" : "#1D1D1F",
                  borderRadius: "10px",
                  padding: "10px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "4px"
                }}
              >
                <span>Pay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("CARD")}
                style={{
                  border: paymentMethod === "CARD" ? "2px solid #0071E3" : "1px solid rgba(0,0,0,0.1)",
                  background: paymentMethod === "CARD" ? "#F5F5F7" : "#FFFFFF",
                  color: "#1D1D1F",
                  borderRadius: "10px",
                  padding: "10px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px"
                }}
              >
                <CreditCard size={14} />
                <span>Credit Card</span>
              </button>
            </div>
          </div>

          {/* Pricing Breakdown */}
          <div
            style={{
              borderTop: "1px solid rgba(0, 0, 0, 0.08)",
              paddingTop: "10px",
              marginBottom: "16px",
              fontSize: "11px",
              color: "#6E6E73"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
              <span>Driveway rent ({rentHours} hrs @ ${hourlyRate}/hr)</span>
              <span>${baseCost}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
              <span>City Parking Tax & Park Cure Fee</span>
              <span>${municipalTax}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", fontWeight: 700, color: "#1D1D1F" }}>
              <span>Total Guaranteed Due</span>
              <span style={{ color: "#0071E3" }}>${grandTotal}</span>
            </div>
          </div>

          {/* Confirm Button */}
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleConfirmReservation}
            style={{
              width: "100%",
              background: "#0071E3",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "12px",
              padding: "14px",
              fontSize: "15px",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px"
            }}
          >
            {isSubmitting ? (
              <span>Confirming Reservation...</span>
            ) : (
              <>
                <span>Reserve Driveway • ${grandTotal}</span>
                <ChevronRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
