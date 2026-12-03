import React, { useState } from "react";
import DeviceFrame from "./components/DeviceFrame";
import BuyerApp from "./components/BuyerApp";
import SellerApp from "./components/SellerApp";
import { CHICAGO_EVENTS, INITIAL_SPOTS, DEMO_BUYER, DEMO_BUYER_VEHICLES } from "./data/mockData";

export default function App() {
  const [role, setRole] = useState("buyer"); // 'buyer' or 'seller'
  const [events, setEvents] = useState(CHICAGO_EVENTS);
  const [spots, setSpots] = useState(INITIAL_SPOTS);
  const [selectedEvent, setSelectedEvent] = useState(CHICAGO_EVENTS[0]);
  const [selectedVehicle, setSelectedVehicle] = useState(DEMO_BUYER_VEHICLES[0]);
  const [isBookingPassOpen, setIsBookingPassOpen] = useState(false);
  
  // Active booking for Alex Miller
  const [activeBooking, setActiveBooking] = useState({
    spot: INITIAL_SPOTS[0],
    event: CHICAGO_EVENTS[0],
    hours: 2,
    totalPaid: "32.50",
    paymentMethod: "APPLE_PAY",
    bookingCode: "CHI-892182",
    bookedAt: "1:15 PM",
    buyerName: DEMO_BUYER.name,
    buyerCar: DEMO_BUYER_VEHICLES[0].name,
    buyerPlate: DEMO_BUYER_VEHICLES[0].plate,
    validUntil: "2 hours from check-in",
    checkedIn: false,
    checkedInAt: null
  });

  const handleResetData = () => {
    setSpots(INITIAL_SPOTS);
    setSelectedEvent(CHICAGO_EVENTS[0]);
    setSelectedVehicle(DEMO_BUYER_VEHICLES[0]);
    setActiveBooking({
      spot: INITIAL_SPOTS[0],
      event: CHICAGO_EVENTS[0],
      hours: 2,
      totalPaid: "32.50",
      paymentMethod: "APPLE_PAY",
      bookingCode: "CHI-892182",
      bookedAt: "1:15 PM",
      buyerName: DEMO_BUYER.name,
      buyerCar: DEMO_BUYER_VEHICLES[0].name,
      buyerPlate: DEMO_BUYER_VEHICLES[0].plate,
      validUntil: "2 hours from check-in",
      checkedIn: false,
      checkedInAt: null
    });
    setIsBookingPassOpen(false);
  };

  const handleAddNewSpot = (newSpot) => {
    setSpots((prev) => [newSpot, ...prev]);
  };

  const handleOpenBookingPass = () => {
    if (activeBooking) {
      if (role !== "buyer") setRole("buyer");
      setIsBookingPassOpen(true);
    }
  };

  return (
    <DeviceFrame
      role={role}
      setRole={setRole}
      onResetData={handleResetData}
      activeBooking={activeBooking}
      onOpenBookingPass={handleOpenBookingPass}
    >
      {role === "buyer" ? (
        <BuyerApp
          events={events}
          spots={spots}
          selectedEvent={selectedEvent}
          onSelectEvent={setSelectedEvent}
          activeBooking={activeBooking}
          setActiveBooking={setActiveBooking}
          selectedVehicle={selectedVehicle}
          onSelectVehicle={setSelectedVehicle}
          vehicles={DEMO_BUYER_VEHICLES}
          isBookingPassOpen={isBookingPassOpen}
          setIsBookingPassOpen={setIsBookingPassOpen}
        />
      ) : (
        <SellerApp
          spots={spots}
          onAddNewSpot={handleAddNewSpot}
          events={events}
          activeBooking={activeBooking}
          onUpdateBooking={setActiveBooking}
        />
      )}
    </DeviceFrame>
  );
}

