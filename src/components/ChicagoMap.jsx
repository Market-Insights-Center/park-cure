import React, { useEffect, useRef } from "react";
import L from "leaflet";

export default function ChicagoMap({
  selectedEvent,
  spots,
  selectedSpot,
  onSelectSpot,
  activeRoute = null,
  userLocation = [41.8781, -87.6298]
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const routeLayerRef = useRef(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView(selectedEvent?.coords || [41.8623, -87.6167], 15);

      // OpenStreetMap clean tile layer
      L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          maxZoom: 19,
          subdomains: ["a", "b", "c"]
        }
      ).addTo(map);

      // Minimalist zoom control
      L.control
        .zoom({
          position: "topright"
        })
        .addTo(map);

      markersLayerRef.current = L.layerGroup().addTo(map);
      routeLayerRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Center and Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    // 1. Add Venue Landmark Marker
    if (selectedEvent) {
      const venueHtml = `
        <div class="venue-pin">
          <span style="display:inline-block; width:6px; height:6px; border-radius:50%; background:#FF9500;"></span>
          <span>${selectedEvent.venue}</span>
        </div>
      `;

      const venueIcon = L.divIcon({
        html: venueHtml,
        className: "custom-map-pin",
        iconSize: [130, 30],
        iconAnchor: [65, 15]
      });

      L.marker(selectedEvent.coords, { icon: venueIcon })
        .addTo(markersLayerRef.current);
    }

    // 2. Add SpotHero / Apple Maps Style Price Pins
    spots.forEach((spot) => {
      const isSelected = selectedSpot?.id === spot.id;
      const isOptimal = spot.isOptimal;

      const pinHtml = `
        <div class="spot-price-pin ${isOptimal ? "optimal" : ""} ${isSelected ? "selected" : ""}">
          <span>$${spot.ratePerHour}</span>
          ${isOptimal ? `<span style="font-size: 9px; opacity: 0.85; text-transform: uppercase; font-weight: 600;">Top</span>` : ""}
        </div>
      `;

      const spotIcon = L.divIcon({
        html: pinHtml,
        className: "custom-map-pin",
        iconSize: [70, 26],
        iconAnchor: [35, 13]
      });

      const marker = L.marker(spot.coords, { icon: spotIcon })
        .addTo(markersLayerRef.current);

      marker.on("click", () => {
        onSelectSpot(spot);
      });
    });

    // 3. User Location Pulse Marker
    if (userLocation) {
      const userHtml = `
        <div style="
          width: 14px;
          height: 14px;
          background: #0071E3;
          border: 2.5px solid #FFFFFF;
          border-radius: 50%;
          box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.25), 0 2px 6px rgba(0,0,0,0.3);
        "></div>
      `;
      const userIcon = L.divIcon({
        html: userHtml,
        className: "custom-map-pin",
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      });
      L.marker(userLocation, { icon: userIcon }).addTo(markersLayerRef.current);
    }

    // Smooth Pan to selected spot
    if (selectedSpot) {
      map.flyTo(selectedSpot.coords, 16, { animate: true, duration: 0.6 });
    } else if (selectedEvent) {
      map.flyTo(selectedEvent.coords, 15, { animate: true, duration: 0.6 });
    }
  }, [selectedEvent, spots, selectedSpot, userLocation]);

  // Turn-by-Turn Driving Route Line
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !routeLayerRef.current) return;

    routeLayerRef.current.clearLayers();

    if (activeRoute && userLocation && selectedSpot) {
      const midLat = (userLocation[0] + selectedSpot.coords[0]) / 2 + 0.001;
      const midLng = (userLocation[1] + selectedSpot.coords[1]) / 2;
      const path = [userLocation, [midLat, midLng], selectedSpot.coords];

      const polyline = L.polyline(path, {
        color: "#0071E3",
        weight: 5,
        opacity: 0.9,
        lineCap: "round",
        lineJoin: "round"
      }).addTo(routeLayerRef.current);

      map.fitBounds(polyline.getBounds(), { padding: [35, 35] });
    }
  }, [activeRoute, selectedSpot, userLocation]);

  return (
    <div
      ref={mapContainerRef}
      style={{
        width: "100%",
        height: "100%",
        borderRadius: "14px",
        overflow: "hidden"
      }}
    />
  );
}
