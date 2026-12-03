import React, { useState } from "react";
import {
  Search,
  MapPin,
  Calendar,
  ChevronDown,
  Navigation,
  Phone,
  Star,
  Check,
  ArrowRight,
  ShieldCheck,
  Clock,
  Car
} from "lucide-react";
import ChicagoMap from "./ChicagoMap";
import SpotDetailModal from "./SpotDetailModal";
import BookingPassModal from "./BookingPassModal";

export default function BuyerApp({
  events,
  spots,
  selectedEvent,
  onSelectEvent,
  activeBooking,
  setActiveBooking,
  selectedVehicle,
  onSelectVehicle,
  vehicles = [],
  isBookingPassOpen,
  setIsBookingPassOpen
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedSpot, setSelectedSpot] = useState(spots.find((s) => s.isOptimal) || spots[0]);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [showEventDropdown, setShowEventDropdown] = useState(false);
  const [viewMode, setViewMode] = useState("split"); // 'split', 'list', 'map'
  const [navigationActive, setNavigationActive] = useState(false);

  const eventSpots = spots.filter((s) => s.eventId === selectedEvent?.id);

  const filteredSpots = eventSpots.filter((s) => {
    const matchesSearch =
      s.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (activeFilter === "closest") return (s.walkTimeMin || 99) <= 5;
    if (activeFilter === "budget") return (s.ratePerHour || 0) <= 15;
    if (activeFilter === "optimal") return Boolean(s.isOptimal);
    return true;
  });

  const activeSpot = selectedSpot || filteredSpots[0] || eventSpots[0] || spots[0];

  const handleSpotCardClick = (spot) => {
    setSelectedSpot(spot);
  };

  const handleOpenDetail = (spot) => {
    setSelectedSpot(spot);
    setIsDetailModalOpen(true);
  };

  const handleReservationSuccess = (bookingData) => {
    setActiveBooking(bookingData);
    setIsDetailModalOpen(false);
    setIsBookingPassOpen(true);
    setNavigationActive(true);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
      {/* iOS App Navigation Bar */}
      <div
        style={{
          padding: "8px 16px 12px 16px",
          background: "#FFFFFF",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
          zIndex: 40
        }}
      >
        {/* Clean Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
          <div>
            <div style={{ fontSize: "17px", fontWeight: 700, color: "#1D1D1F", letterSpacing: "-0.4px" }}>
              Park Cure
            </div>
            <div style={{ fontSize: "11px", color: "#6E6E73", fontWeight: 500 }}>
              Chicago Event Parking
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            {selectedVehicle && (
              <div
                style={{
                  background: "#F5F5F7",
                  border: "1px solid rgba(0, 0, 0, 0.08)",
                  borderRadius: "14px",
                  padding: "4px 8px",
                  fontSize: "10px",
                  fontWeight: 600,
                  color: "#1D1D1F",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px"
                }}
                title={selectedVehicle.name}
              >
                <Car size={11} color="#0071E3" />
                <span>{selectedVehicle.plate.replace("IL • ", "")}</span>
              </div>
            )}

            {activeBooking && (
              <button
                type="button"
                onClick={() => setIsBookingPassOpen(true)}
                style={{
                  background: activeBooking.checkedIn ? "#E8F5E9" : "#0071E3",
                  color: activeBooking.checkedIn ? "#1B5E20" : "#FFFFFF",
                  border: activeBooking.checkedIn ? "1px solid rgba(46, 125, 50, 0.2)" : "none",
                  borderRadius: "16px",
                  padding: "4px 10px",
                  fontSize: "11px",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  cursor: "pointer"
                }}
              >
                <Navigation size={11} />
                <span>{activeBooking.checkedIn ? "Parked" : "Active Trip"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Chicago Event Selector */}
        <div style={{ position: "relative" }}>
          <button
            type="button"
            onClick={() => setShowEventDropdown(!showEventDropdown)}
            style={{
              width: "100%",
              background: "#F5F5F7",
              border: "1px solid rgba(0, 0, 0, 0.06)",
              borderRadius: "12px",
              padding: "8px 12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              cursor: "pointer",
              textAlign: "left"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "7px",
                  background: "#1D1D1F",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  fontWeight: 700
                }}
              >
                {selectedEvent?.category}
              </div>
              <div>
                <div style={{ fontSize: "12px", fontWeight: 600, color: "#1D1D1F" }}>
                  {selectedEvent?.name}
                </div>
                <div style={{ fontSize: "10px", color: "#6E6E73" }}>
                  {selectedEvent?.venue} • {selectedEvent?.date}
                </div>
              </div>
            </div>
            <ChevronDown size={15} color="#86868B" />
          </button>

          {/* Event Picker Menu */}
          {showEventDropdown && (
            <div
              style={{
                position: "absolute",
                top: "105%",
                left: 0,
                right: 0,
                background: "#FFFFFF",
                borderRadius: "14px",
                boxShadow: "0 10px 28px rgba(0,0,0,0.14)",
                border: "1px solid rgba(0, 0, 0, 0.08)",
                zIndex: 100,
                overflow: "hidden",
                padding: "4px"
              }}
            >
              <div style={{ padding: "6px 8px", fontSize: "10px", fontWeight: 600, color: "#86868B", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Upcoming Chicago Events
              </div>
              {events.map((ev) => (
                <div
                  key={ev.id}
                  onClick={() => {
                    onSelectEvent(ev);
                    setShowEventDropdown(false);
                    const firstSpot = spots.find((s) => s.eventId === ev.id);
                    if (firstSpot) setSelectedSpot(firstSpot);
                  }}
                  style={{
                    padding: "8px 10px",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    background: selectedEvent?.id === ev.id ? "#F5F5F7" : "transparent"
                  }}
                >
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: 600, color: "#1D1D1F" }}>
                      {ev.name}
                    </div>
                    <div style={{ fontSize: "10px", color: "#6E6E73" }}>
                      {ev.venue} ({ev.neighborhood})
                    </div>
                  </div>
                  <span style={{ fontSize: "10px", color: "#86868B", fontWeight: 500 }}>
                    {ev.date.split("•")[0]}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Search & Layout Segmented Switcher */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px" }}>
          <div
            style={{
              flex: 1,
              background: "#F5F5F7",
              border: "1px solid rgba(0, 0, 0, 0.05)",
              borderRadius: "10px",
              padding: "6px 10px",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <Search size={13} color="#86868B" />
            <input
              type="text"
              placeholder="Search address or street..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: "none",
                background: "transparent",
                outline: "none",
                fontSize: "12px",
                width: "100%",
                color: "#1D1D1F"
              }}
            />
          </div>

          <div style={{ display: "flex", background: "#EBEBED", padding: "2px", borderRadius: "8px" }}>
            {["split", "map", "list"].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                style={{
                  border: "none",
                  background: viewMode === mode ? "#FFFFFF" : "transparent",
                  color: viewMode === mode ? "#1D1D1F" : "#6E6E73",
                  padding: "4px 8px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: viewMode === mode ? 600 : 500,
                  cursor: "pointer",
                  boxShadow: viewMode === mode ? "0 1px 2px rgba(0,0,0,0.08)" : "none",
                  textTransform: "capitalize"
                }}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Filter Chips */}
        <div style={{ display: "flex", gap: "6px", marginTop: "8px", overflowX: "auto", paddingBottom: "2px" }} className="custom-scroll">
          {[
            { id: "all", label: "All Spots" },
            { id: "closest", label: "Closest (< 5 min)" },
            { id: "budget", label: "Under $20/hr" },
            { id: "optimal", label: "Top Pick" }
          ].map((chip) => {
            const isActive = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActiveFilter(chip.id)}
                style={{
                  background: isActive ? "#1D1D1F" : "#F5F5F7",
                  color: isActive ? "#FFFFFF" : "#6E6E73",
                  border: "none",
                  borderRadius: "14px",
                  padding: "4px 10px",
                  fontSize: "10px",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  transition: "all 0.15s ease"
                }}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
        {/* Interactive Map */}
        {(viewMode === "split" || viewMode === "map") && (
          <div
            style={{
              flex: viewMode === "split" ? "1 1 50%" : "1 1 100%",
              width: "100%",
              position: "relative",
              minHeight: "220px"
            }}
          >
            <ChicagoMap
              selectedEvent={selectedEvent}
              spots={eventSpots}
              selectedSpot={activeSpot}
              onSelectSpot={(spot) => setSelectedSpot(spot)}
              activeRoute={navigationActive}
            />

            {/* Subtle venue badge */}
            <div
              style={{
                position: "absolute",
                top: "10px",
                left: "12px",
                background: "rgba(255,255,255,0.95)",
                backdropFilter: "blur(6px)",
                padding: "4px 10px",
                borderRadius: "8px",
                fontSize: "10px",
                fontWeight: 600,
                color: "#1D1D1F",
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                zIndex: 400
              }}
            >
              {selectedEvent?.venue} • {eventSpots.length} Private Driveways
            </div>
          </div>
        )}

        {/* Spots List */}
        {(viewMode === "split" || viewMode === "list") && (
          <div
            style={{
              flex: viewMode === "split" ? "1 1 50%" : "1 1 100%",
              overflowY: "auto",
              padding: "10px 14px 90px 14px",
              background: "#F5F5F7"
            }}
            className="custom-scroll"
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <div style={{ fontSize: "11px", fontWeight: 600, color: "#6E6E73", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Available Driveways ({filteredSpots.length})
              </div>
              <span style={{ fontSize: "11px", color: "#86868B" }}>Sorted by distance</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {filteredSpots.map((spot) => {
                const isSelected = activeSpot?.id === spot.id;
                return (
                  <div
                    key={spot.id}
                    onClick={() => handleSpotCardClick(spot)}
                    style={{
                      background: "#FFFFFF",
                      borderRadius: "12px",
                      padding: "10px",
                      border: isSelected ? "1.5px solid #0071E3" : "1px solid rgba(0, 0, 0, 0.06)",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
                      cursor: "pointer",
                      transition: "border 0.15s ease"
                    }}
                  >
                    {/* Thumbnail */}
                    <div style={{ position: "relative", width: "68px", height: "68px", flexShrink: 0, borderRadius: "8px", overflow: "hidden" }}>
                      <img
                        src={spot.image}
                        alt={spot.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                      {spot.isOptimal && (
                        <div
                          style={{
                            position: "absolute",
                            top: "4px",
                            left: "4px",
                            background: "#1D1D1F",
                            color: "#FFFFFF",
                            fontSize: "8px",
                            fontWeight: 700,
                            padding: "2px 4px",
                            borderRadius: "4px",
                            textTransform: "uppercase"
                          }}
                        >
                          Top Pick
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ fontSize: "13px", fontWeight: 600, color: "#1D1D1F", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {spot.shortAddress}
                        </div>
                        <div style={{ fontSize: "13px", fontWeight: 700, color: "#1D1D1F" }}>
                          ${spot.ratePerHour}<span style={{ fontSize: "10px", fontWeight: 500, color: "#6E6E73" }}>/hr</span>
                        </div>
                      </div>

                      <div style={{ fontSize: "11px", color: "#6E6E73", marginTop: "2px" }}>
                        {spot.walkTimeMin} min walk ({spot.distanceMiles} mi) • {spot.rating} ★
                      </div>

                      <div style={{ fontSize: "10px", color: "#86868B", marginTop: "2px" }}>
                        {spot.host.name} • {spot.spotType}
                      </div>
                    </div>

                    {/* Clean Reserve Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenDetail(spot);
                      }}
                      style={{
                        background: isSelected ? "#0071E3" : "#F5F5F7",
                        color: isSelected ? "#FFFFFF" : "#1D1D1F",
                        border: "none",
                        borderRadius: "8px",
                        padding: "7px 11px",
                        fontSize: "11px",
                        fontWeight: 600,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                        flexShrink: 0
                      }}
                    >
                      Reserve
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Dock Card */}
        {activeSpot && (
          <div
            style={{
              position: "absolute",
              bottom: "10px",
              left: "12px",
              right: "12px",
              background: "#FFFFFF",
              borderRadius: "16px",
              padding: "12px 14px",
              boxShadow: "0 6px 20px rgba(0, 0, 0, 0.12)",
              border: "1px solid rgba(0, 0, 0, 0.06)",
              zIndex: 50,
              animation: "slideUp 0.2s ease-out"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <img
                  src={activeSpot.host.avatar}
                  alt={activeSpot.host.name}
                  style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover" }}
                />
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#1D1D1F" }}>
                    {activeSpot.shortAddress}
                  </div>
                  <div style={{ fontSize: "11px", color: "#6E6E73" }}>
                    Host: {activeSpot.host.name} • {activeSpot.host.phone1}
                  </div>
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#1D1D1F" }}>
                  ${activeSpot.ratePerHour}<span style={{ fontSize: "10px", color: "#6E6E73", fontWeight: 500 }}>/hr</span>
                </div>
                <div style={{ fontSize: "10px", color: "#34C759", fontWeight: 600 }}>Available</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleOpenDetail(activeSpot)}
              style={{
                width: "100%",
                background: "#0071E3",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "10px",
                padding: "10px 14px",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px"
              }}
            >
              <span>Continue to Reserve</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Spot Detail Modal */}
      {isDetailModalOpen && (
        <SpotDetailModal
          spot={selectedSpot}
          selectedEvent={selectedEvent}
          onClose={() => setIsDetailModalOpen(false)}
          onReserveSuccess={handleReservationSuccess}
          selectedVehicle={selectedVehicle}
          onSelectVehicle={onSelectVehicle}
          vehicles={vehicles}
        />
      )}

      {/* Booking Pass Modal */}
      {isBookingPassOpen && activeBooking && (
        <BookingPassModal
          booking={activeBooking}
          onUpdateBooking={setActiveBooking}
          onClose={() => setIsBookingPassOpen(false)}
          onShowDirectionsOnMap={() => {
            setIsBookingPassOpen(false);
            setViewMode("map");
            setNavigationActive(true);
          }}
        />
      )}
    </div>
  );
}
