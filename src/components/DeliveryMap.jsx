import { useEffect, useRef, useState } from "react";
import { control, divIcon, layerGroup, map, marker, tileLayer } from "leaflet";
import { useLanguage } from "../i18n/languageContext.js";
import "leaflet/dist/leaflet.css";

const yozyovonCenter = [40.6472, 71.7283];
const satelliteTileUrl = import.meta.env.VITE_DELIVERY_SATELLITE_TILES;
const basemaps = {
  streets: {
    label: "mapStreets",
    url: import.meta.env.VITE_DELIVERY_MAP_TILES || "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  satellite: {
    label: "mapSatellite",
    url: satelliteTileUrl || "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg",
    maxZoom: satelliteTileUrl ? 19 : 14,
    attribution: satelliteTileUrl
      ? import.meta.env.VITE_DELIVERY_SATELLITE_ATTRIBUTION || ""
      : '<a href="https://cloudless.eox.at/">EOxCloudless</a> by EOX IT Services GmbH (modified Copernicus Sentinel data 2016 &amp; 2017)',
  },
};

const deliveryPin = divIcon({
  className: "address-map-pin",
  iconSize: [32, 40],
  iconAnchor: [16, 38],
  html: '<svg width="32" height="40" viewBox="0 0 32 40" aria-hidden="true"><path d="M16 38S2 24 2 15a14 14 0 1 1 28 0c0 9-14 23-14 23Z" fill="#c91831" stroke="#fff" stroke-width="2"/><circle cx="16" cy="15" r="5" fill="#fff"/></svg>',
});

function getCoordinates(point) {
  const { lat, lng } = point.wrap();
  return { latitude: Number(lat.toFixed(6)), longitude: Number(lng.toFixed(6)) };
}

export default function DeliveryMap({ location, onSelect }) {
  const { t } = useLanguage();
  const element = useRef(null);
  const mapRef = useRef(null);
  const pinLayer = useRef(null);
  const [initialLocation] = useState(location);
  const [basemap, setBasemap] = useState("streets");
  const [unavailableBasemap, setUnavailableBasemap] = useState(null);

  useEffect(() => {
    const center = initialLocation
      ? [initialLocation.latitude, initialLocation.longitude]
      : yozyovonCenter;
    const deliveryMap = map(element.current, {
      zoomControl: false,
      minZoom: 3,
      maxZoom: 19,
      scrollWheelZoom: true,
      wheelPxPerZoomLevel: 100,
      zoomSnap: 0.5,
      touchZoom: true,
      bounceAtZoomLimits: false,
    }).setView(center, initialLocation ? 17 : 16);
    mapRef.current = deliveryMap;
    pinLayer.current = layerGroup().addTo(deliveryMap);

    control.zoom({ zoomInTitle: t("mapZoomIn"), zoomOutTitle: t("mapZoomOut") }).addTo(deliveryMap);
    deliveryMap.attributionControl.setPrefix(false);

    const resizeObserver = new ResizeObserver(() => deliveryMap.invalidateSize({ debounceMoveend: true }));
    resizeObserver.observe(element.current);
    deliveryMap.on("click", ({ latlng }) => onSelect(getCoordinates(latlng)));
    return () => {
      resizeObserver.disconnect();
      deliveryMap.remove();
      mapRef.current = null;
      pinLayer.current = null;
    };
  }, [initialLocation, onSelect, t]);

  useEffect(() => {
    const { url, attribution, maxZoom = 19 } = basemaps[basemap];
    let loadedTile = false;
    let failedTile = false;
    const deliveryMap = mapRef.current;
    if (deliveryMap.getZoom() > maxZoom) deliveryMap.setZoom(maxZoom, { animate: false });
    deliveryMap.setMaxZoom(maxZoom);
    const tiles = tileLayer(url, { maxZoom, attribution });
    tiles.on("loading", () => { loadedTile = false; failedTile = false; });
    tiles.on("tileload", () => { loadedTile = true; });
    tiles.on("tileerror", () => { failedTile = true; });
    tiles.on("load", () => setUnavailableBasemap(failedTile && !loadedTile ? basemap : null));
    tiles.addTo(deliveryMap);
    return () => tiles.remove();
  }, [basemap, t]);

  useEffect(() => {
    const layer = pinLayer.current;
    layer.clearLayers();
    if (location) {
      marker([location.latitude, location.longitude], {
        icon: deliveryPin,
        keyboard: false,
        interactive: false,
      }).addTo(layer);
    }
  }, [location, t]);

  function chooseWithKeyboard(event) {
    if (event.key === "Enter" && event.target === event.currentTarget) {
      event.preventDefault();
      onSelect(getCoordinates(mapRef.current.getCenter()));
    }
  }

  return (
    <div className="address-map-picker">
      <p className="address-map-note">{t("deliveryMapHint")}</p>
      <div className="address-map-modes" role="group" aria-label={t("mapView")}>
        {Object.entries(basemaps).map(([id, { label }]) => (
          <button className="address-map-mode" key={id} type="button" aria-pressed={basemap === id} onClick={() => setBasemap(id)}>
            {t(label)}
          </button>
        ))}
      </div>
      <div className="address-map" ref={element} role="region" aria-label={t("deliveryMap")} onKeyDown={chooseWithKeyboard} />
      {unavailableBasemap === basemap && (
        <p className="address-map-note" role="status">{t("deliveryMapUnavailable")}</p>
      )}
      {basemap === "satellite" && !satelliteTileUrl && unavailableBasemap !== basemap && (
        <p className="address-map-note">{t("satelliteZoomLimit")}</p>
      )}
    </div>
  );
}
