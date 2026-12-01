import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Salon } from '../../types';
import { resolveSalonImage } from '../../assets/imageRegistry';
import {
  MapPin,
  Navigation,
  Car,
  Footprints,
  Star,
  Calendar,
  Info,
  Search,
  X,
  AlertCircle,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import {
  INITIAL_SALONS,
  calculateDistanceKm,
  estimateTravelTimes,
  DEFAULT_USER_LOCATION,
  IRAN_CITIES,
  normalizePersianText,
  resolveSalonCoordinates
} from '../../data/mockData';

interface UserLocationState {
  lat: number;
  lng: number;
  city: string;
  district: string;
}

interface SalonMapViewProps {
  salons?: Salon[];
  selectedSalonId?: string;
  onSelectSalon: (salon: Salon) => void;
  onBookSalon: (salon: Salon) => void;
  userLocation?: UserLocationState;
  onUpdateUserLocation?: (loc: UserLocationState) => void;
  className?: string;
  compact?: boolean;
  initialCity?: string;
  initialDistrict?: string;
  initialGender?: 'all' | 'women' | 'men';
  lockedGender?: 'women' | 'men';
  cityOptions?: string[];
  onCityFilterChange?: (city: string) => void;
  onGenderFilterChange?: (gender: 'all' | 'women' | 'men') => void;
  onResetParentFilters?: () => void;
}

interface NormalizedSalon extends Salon {
  resolvedLat: number;
  resolvedLng: number;
  isSampleFallbackCoord: boolean;
}

function sanitizeCityParam(city?: string): string {
  const norm = normalizePersianText(city);
  if (!norm || norm === 'همه' || norm === 'همه شهرها') {
    return 'همه شهرها';
  }
  const exactMatch = IRAN_CITIES.find((c) => normalizePersianText(c) === norm);
  return exactMatch || city!.trim();
}

function createSalonMarkerElement(salon: Salon, isSelected: boolean): HTMLElement {
  const wrapper = document.createElement('div');
  wrapper.dir = 'rtl';
  wrapper.style.width = '120px';
  wrapper.style.display = 'flex';
  wrapper.style.flexDirection = 'column';
  wrapper.style.alignItems = 'center';
  wrapper.style.cursor = 'pointer';
  wrapper.style.pointerEvents = 'auto';

  const pin = document.createElement('div');
  pin.dataset.role = 'pin';
  pin.style.borderRadius = '9999px';
  pin.style.display = 'flex';
  pin.style.alignItems = 'center';
  pin.style.justifyContent = 'center';
  pin.style.transition = 'transform 150ms ease';

  const innerDot = document.createElement('div');
  innerDot.dataset.role = 'dot';
  innerDot.style.borderRadius = '9999px';
  innerDot.style.backgroundColor = '#FFFFFF';
  pin.appendChild(innerDot);

  const label = document.createElement('div');
  label.dataset.role = 'label';
  label.textContent = salon.name
    .replace('سالن زیبایی ', '')
    .replace('استودیو پیرایش آقایان ', '');
  label.style.marginTop = '3px';
  label.style.padding = '2px 7px';
  label.style.borderRadius = '8px';
  label.style.fontSize = '11px';
  label.style.fontWeight = '700';
  label.style.whiteSpace = 'nowrap';
  label.style.maxWidth = '118px';
  label.style.overflow = 'hidden';
  label.style.textOverflow = 'ellipsis';
  label.style.boxShadow = '0 2px 6px rgba(36, 28, 51, 0.12)';

  wrapper.appendChild(pin);
  wrapper.appendChild(label);
  applyMarkerSelectedStyle(wrapper, salon, isSelected);
  return wrapper;
}

function applyMarkerSelectedStyle(
  wrapper: HTMLElement,
  salon: Salon,
  isSelected: boolean
): void {
  const pin = wrapper.querySelector<HTMLElement>('[data-role="pin"]');
  const dot = wrapper.querySelector<HTMLElement>('[data-role="dot"]');
  const label = wrapper.querySelector<HTMLElement>('[data-role="label"]');
  const bgColor = isSelected
    ? '#C8A262'
    : salon.gender === 'women'
    ? '#B76E79'
    : '#2E3573';

  if (pin) {
    const size = isSelected ? '32px' : '26px';
    pin.style.width = size;
    pin.style.height = size;
    pin.style.backgroundColor = bgColor;
    pin.style.border = isSelected ? '3px solid #FFFFFF' : '2.5px solid #FFFFFF';
    pin.style.boxShadow = isSelected
      ? '0 6px 16px rgba(71, 44, 112, 0.38)'
      : '0 3px 10px rgba(36, 28, 51, 0.25)';
  }
  if (dot) {
    dot.style.width = isSelected ? '10px' : '8px';
    dot.style.height = isSelected ? '10px' : '8px';
  }
  if (label) {
    label.style.backgroundColor = isSelected ? '#241C33' : 'rgba(255, 255, 255, 0.94)';
    label.style.color = isSelected ? '#FFFFFF' : '#241C33';
    label.style.border = isSelected ? '1px solid #C8A262' : '1px solid #EAE4F2';
  }
}

function createUserMarkerElement(): HTMLElement {
  const wrapper = document.createElement('div');
  wrapper.dir = 'rtl';
  wrapper.style.width = '90px';
  wrapper.style.display = 'flex';
  wrapper.style.flexDirection = 'column';
  wrapper.style.alignItems = 'center';
  wrapper.style.pointerEvents = 'none';

  const outer = document.createElement('div');
  outer.style.width = '22px';
  outer.style.height = '22px';
  outer.style.borderRadius = '9999px';
  outer.style.backgroundColor = 'rgba(71, 44, 112, 0.22)';
  outer.style.display = 'flex';
  outer.style.alignItems = 'center';
  outer.style.justifyContent = 'center';

  const core = document.createElement('div');
  core.style.width = '13px';
  core.style.height = '13px';
  core.style.borderRadius = '9999px';
  core.style.backgroundColor = '#472C70';
  core.style.border = '2.5px solid #FFFFFF';
  core.style.boxShadow = '0 2px 8px rgba(71, 44, 112, 0.45)';
  outer.appendChild(core);

  const badge = document.createElement('div');
  badge.textContent = 'موقعیت شما';
  badge.style.marginTop = '2px';
  badge.style.padding = '1px 6px';
  badge.style.borderRadius = '6px';
  badge.style.backgroundColor = '#472C70';
  badge.style.color = '#FFFFFF';
  badge.style.fontSize = '10px';
  badge.style.fontWeight = '700';
  badge.style.whiteSpace = 'nowrap';

  wrapper.appendChild(outer);
  wrapper.appendChild(badge);
  return wrapper;
}

function buildSalonPopupNode(
  salon: NormalizedSalon,
  distanceKm: number,
  onSelectSalon: (salon: Salon) => void,
  onBookSalon: (salon: Salon) => void
): HTMLElement {
  const container = document.createElement('div');
  container.dir = 'rtl';
  container.style.minWidth = '220px';
  container.style.maxWidth = '260px';
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.gap = '8px';

  const topRow = document.createElement('div');
  topRow.style.display = 'flex';
  topRow.style.alignItems = 'center';
  topRow.style.justifyContent = 'space-between';
  topRow.style.gap = '6px';

  const genderBadge = document.createElement('span');
  genderBadge.textContent =
    salon.gender === 'women'
      ? 'ویژه بانوان'
      : salon.gender === 'men'
      ? 'ویژه آقایان'
      : 'بانوان و آقایان';
  genderBadge.style.fontSize = '10px';
  genderBadge.style.fontWeight = '700';
  genderBadge.style.padding = '2px 8px';
  genderBadge.style.borderRadius = '6px';
  genderBadge.style.backgroundColor = salon.gender === 'women' ? '#F9EBEE' : '#EAF0F9';
  genderBadge.style.color = salon.gender === 'women' ? '#7A437A' : '#2E3573';

  const ratingBadge = document.createElement('span');
  ratingBadge.textContent = `★ ${salon.rating}`;
  ratingBadge.style.fontSize = '11px';
  ratingBadge.style.fontWeight = '700';
  ratingBadge.style.color = '#6E5120';
  ratingBadge.style.backgroundColor = '#FAF5EB';
  ratingBadge.style.padding = '2px 7px';
  ratingBadge.style.borderRadius = '6px';

  topRow.appendChild(genderBadge);
  topRow.appendChild(ratingBadge);

  const title = document.createElement('h4');
  title.textContent = salon.name;
  title.style.margin = '0';
  title.style.fontSize = '13px';
  title.style.fontWeight = '800';
  title.style.color = '#241C33';

  const locationLine = document.createElement('p');
  locationLine.textContent = `${salon.city}، ${salon.district} (${distanceKm} کیلومتر)`;
  locationLine.style.margin = '0';
  locationLine.style.fontSize = '11px';
  locationLine.style.color = '#645B75';

  const sampleNote = document.createElement('span');
  sampleNote.textContent = 'مختصات آزمایشی (نمونه)';
  sampleNote.style.fontSize = '10px';
  sampleNote.style.color = '#8E84A1';

  const actions = document.createElement('div');
  actions.style.display = 'flex';
  actions.style.gap = '6px';
  actions.style.marginTop = '2px';

  const detailsBtn = document.createElement('button');
  detailsBtn.type = 'button';
  detailsBtn.textContent = 'مشاهده جزئیات';
  detailsBtn.style.flex = '1';
  detailsBtn.style.padding = '6px 8px';
  detailsBtn.style.borderRadius = '8px';
  detailsBtn.style.border = '1px solid #EAE4F2';
  detailsBtn.style.backgroundColor = '#FAF8FB';
  detailsBtn.style.color = '#241C33';
  detailsBtn.style.fontSize = '11px';
  detailsBtn.style.fontWeight = '700';
  detailsBtn.style.cursor = 'pointer';
  detailsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    onSelectSalon(salon);
  });

  const bookBtn = document.createElement('button');
  bookBtn.type = 'button';
  bookBtn.textContent = 'رزرو نوبت';
  bookBtn.style.flex = '1';
  bookBtn.style.padding = '6px 8px';
  bookBtn.style.borderRadius = '8px';
  bookBtn.style.border = 'none';
  bookBtn.style.backgroundColor = '#472C70';
  bookBtn.style.color = '#FFFFFF';
  bookBtn.style.fontSize = '11px';
  bookBtn.style.fontWeight = '700';
  bookBtn.style.cursor = 'pointer';
  bookBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    onBookSalon(salon);
  });

  actions.appendChild(bookBtn);
  actions.appendChild(detailsBtn);

  container.appendChild(topRow);
  container.appendChild(title);
  container.appendChild(locationLine);
  container.appendChild(sampleNote);
  container.appendChild(actions);

  return container;
}

export const SalonMapView: React.FC<SalonMapViewProps> = ({
  salons = INITIAL_SALONS,
  selectedSalonId,
  onSelectSalon,
  onBookSalon,
  userLocation = DEFAULT_USER_LOCATION,
  onUpdateUserLocation,
  className = '',
  compact = false,
  initialCity = 'همه شهرها',
  initialDistrict = '',
  initialGender = 'all',
  lockedGender,
  cityOptions,
  onCityFilterChange,
  onGenderFilterChange,
  onResetParentFilters
}) => {
  const sourceSalons = Array.isArray(salons) ? salons : INITIAL_SALONS;

  const [activeSalonId, setActiveSalonId] = useState<string | null>(
    selectedSalonId || sourceSalons[0]?.id || null
  );
  const [activeCity, setActiveCity] = useState<string>(sanitizeCityParam(initialCity));
  const [districtSearch, setDistrictSearch] = useState<string>(initialDistrict || '');
  const [genderFilter, setGenderFilter] = useState<'all' | 'women' | 'men'>(
    lockedGender || initialGender || 'all'
  );
  const [isLocating, setIsLocating] = useState(false);
  const [hasLiveLocation, setHasLiveLocation] = useState(false);
  const [liveUserLocation, setLiveUserLocation] = useState<UserLocationState>(userLocation);
  const [geoFeedback, setGeoFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const userMarkerLayerRef = useRef<L.LayerGroup | null>(null);
  const markersByIdRef = useRef<
    Map<string, { marker: L.Marker; salon: NormalizedSalon; el: HTMLElement }>
  >(new Map());

  const onSelectSalonRef = useRef(onSelectSalon);
  const onBookSalonRef = useRef(onBookSalon);
  onSelectSalonRef.current = onSelectSalon;
  onBookSalonRef.current = onBookSalon;

  // Sync external initial filters when parent controls change
  useEffect(() => {
    setActiveCity(sanitizeCityParam(initialCity));
  }, [initialCity]);

  useEffect(() => {
    setDistrictSearch(initialDistrict || '');
  }, [initialDistrict]);

  useEffect(() => {
    if (lockedGender) {
      setGenderFilter(lockedGender);
    } else {
      setGenderFilter(initialGender || 'all');
    }
  }, [lockedGender, initialGender]);

  useEffect(() => {
    if (selectedSalonId) {
      setActiveSalonId(selectedSalonId);
    }
  }, [selectedSalonId]);

  const effectiveUserLocation = hasLiveLocation ? liveUserLocation : userLocation;

  // Guarantee every salon has valid numeric sample/resolved coordinates
  const salonsWithCoords = useMemo<NormalizedSalon[]>(() => {
    return sourceSalons.map((salon, idx) => {
      const coords = resolveSalonCoordinates(salon, idx);
      return {
        ...salon,
        latitude: coords.lat,
        longitude: coords.lng,
        resolvedLat: coords.lat,
        resolvedLng: coords.lng,
        isSampleFallbackCoord: coords.isSampleFallback
      };
    });
  }, [sourceSalons]);

  // Available cities present in provided salons + parent cityOptions + IRAN_CITIES order
  const availableCities = useMemo(() => {
    if (cityOptions && cityOptions.length > 0) {
      return cityOptions;
    }
    const citySet = new Set(salonsWithCoords.map((s) => normalizePersianText(s.city)));
    const ordered = IRAN_CITIES.filter(
      (c) => c === 'همه شهرها' || citySet.has(normalizePersianText(c))
    );
    salonsWithCoords.forEach((s) => {
      const norm = normalizePersianText(s.city);
      if (norm && !ordered.some((o) => normalizePersianText(o) === norm)) {
        ordered.push(s.city);
      }
    });
    return ordered.length > 1 ? ordered : IRAN_CITIES;
  }, [salonsWithCoords, cityOptions]);

  const displayedSalons = useMemo(() => {
    const normalizedCityFilter = normalizePersianText(activeCity);
    const normalizedQuery = normalizePersianText(districtSearch);

    return salonsWithCoords.filter((salon) => {
      if (
        genderFilter !== 'all' &&
        salon.gender !== genderFilter &&
        salon.gender !== 'both'
      ) {
        return false;
      }

      if (
        normalizedCityFilter &&
        normalizedCityFilter !== normalizePersianText('همه شهرها') &&
        normalizePersianText(salon.city) !== normalizedCityFilter
      ) {
        return false;
      }

      if (normalizedQuery) {
        const matchDistrict = normalizePersianText(salon.district).includes(normalizedQuery);
        const matchCity = normalizePersianText(salon.city).includes(normalizedQuery);
        const matchName = normalizePersianText(salon.name).includes(normalizedQuery);
        const matchAddress = normalizePersianText(salon.address).includes(normalizedQuery);
        if (!matchDistrict && !matchCity && !matchName && !matchAddress) {
          return false;
        }
      }

      return Number.isFinite(salon.resolvedLat) && Number.isFinite(salon.resolvedLng);
    });
  }, [salonsWithCoords, genderFilter, activeCity, districtSearch]);

  const activeSalon = useMemo(() => {
    if (displayedSalons.length === 0) return undefined;
    return displayedSalons.find((s) => s.id === activeSalonId) || displayedSalons[0];
  }, [displayedSalons, activeSalonId]);

  // Keep activeSalonId aligned if current filter hides the previously selected salon
  useEffect(() => {
    if (displayedSalons.length > 0 && !displayedSalons.some((s) => s.id === activeSalonId)) {
      setActiveSalonId(displayedSalons[0].id);
    }
  }, [displayedSalons, activeSalonId]);

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [32.65, 53.68],
      zoom: 5,
      zoomControl: false,
      scrollWheelZoom: true
    });

    L.control.zoom({ position: 'topleft' }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
      maxZoom: 19
    }).addTo(map);

    routeLayerRef.current = L.layerGroup().addTo(map);
    markersLayerRef.current = L.layerGroup().addTo(map);
    userMarkerLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(container);
    }

    return () => {
      window.clearTimeout(timer);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      markersByIdRef.current.clear();
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
      routeLayerRef.current = null;
      userMarkerLayerRef.current = null;
    };
  }, []);

  // Build markers cleanly ONLY when displayedSalons or effectiveUserLocation changes
  // (so clicking a marker does NOT destroy & close its own popup!)
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();
    markersByIdRef.current.clear();

    displayedSalons.forEach((salon) => {
      const isSelected = activeSalon?.id === salon.id;
      const markerEl = createSalonMarkerElement(salon, isSelected);
      const icon = L.divIcon({
        html: markerEl,
        className: 'zibano-leaflet-marker',
        iconSize: [120, 48],
        iconAnchor: [60, 18],
        popupAnchor: [0, -16]
      });

      const marker = L.marker([salon.resolvedLat, salon.resolvedLng], {
        icon,
        zIndexOffset: isSelected ? 500 : 100
      });

      const distKm = calculateDistanceKm(
        effectiveUserLocation.lat,
        effectiveUserLocation.lng,
        salon.resolvedLat,
        salon.resolvedLng
      );

      const popupNode = buildSalonPopupNode(
        salon,
        distKm,
        (target) => onSelectSalonRef.current(target),
        (target) => onBookSalonRef.current(target)
      );

      marker.bindPopup(popupNode, {
        maxWidth: 280,
        offset: [0, -8]
      });

      marker.on('click', () => {
        setActiveSalonId(salon.id);
        marker.openPopup();
      });

      marker.addTo(markersLayer);
      markersByIdRef.current.set(salon.id, { marker, salon, el: markerEl });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayedSalons, effectiveUserLocation]);

  // Update active marker style in-place without calling marker.setIcon() (keeps open popup intact!)
  useEffect(() => {
    const routeLayer = routeLayerRef.current;
    if (!routeLayer) return;

    markersByIdRef.current.forEach(({ marker, salon, el }, id) => {
      const isSelected = activeSalon?.id === id;
      applyMarkerSelectedStyle(el, salon, isSelected);
      marker.setZIndexOffset(isSelected ? 500 : 100);
    });

    routeLayer.clearLayers();
    if (
      activeSalon &&
      (hasLiveLocation ||
        normalizePersianText(activeSalon.city) ===
          normalizePersianText(effectiveUserLocation.city))
    ) {
      L.polyline(
        [
          [effectiveUserLocation.lat, effectiveUserLocation.lng],
          [activeSalon.resolvedLat, activeSalon.resolvedLng]
        ],
        {
          color: '#5A3E8C',
          weight: 2,
          dashArray: '6 6',
          opacity: 0.65
        }
      ).addTo(routeLayer);
    }
  }, [activeSalon, effectiveUserLocation, hasLiveLocation]);

  // Fit map bounds when filtered salons list changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (displayedSalons.length === 1) {
      map.setView([displayedSalons[0].resolvedLat, displayedSalons[0].resolvedLng], 13, {
        animate: true
      });
    } else if (displayedSalons.length > 1) {
      const points: [number, number][] = displayedSalons.map((s) => [
        s.resolvedLat,
        s.resolvedLng
      ]);
      if (hasLiveLocation) {
        points.push([liveUserLocation.lat, liveUserLocation.lng]);
      }
      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, {
        padding: [48, 48],
        maxZoom: 14,
        animate: true
      });
    }
  }, [displayedSalons, hasLiveLocation, liveUserLocation]);

  // Render live user marker when browser geolocation was granted
  useEffect(() => {
    const userLayer = userMarkerLayerRef.current;
    if (!userLayer) return;

    userLayer.clearLayers();
    if (!hasLiveLocation) return;

    const userIcon = L.divIcon({
      html: createUserMarkerElement(),
      className: 'zibano-leaflet-user-marker',
      iconSize: [90, 40],
      iconAnchor: [45, 11]
    });

    const userMarker = L.marker([liveUserLocation.lat, liveUserLocation.lng], {
      icon: userIcon,
      interactive: false,
      zIndexOffset: 50
    });
    userMarker.addTo(userLayer);
  }, [hasLiveLocation, liveUserLocation]);

  const handleGetLocation = () => {
    setGeoFeedback(null);

    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGeoFeedback({
        type: 'error',
        message: 'مرورگر شما از دریافت موقعیت مکانی پشتیبانی نمی‌کند.'
      });
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextLoc: UserLocationState = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          city: activeCity !== 'همه شهرها' ? activeCity : DEFAULT_USER_LOCATION.city,
          district: 'موقعیت زنده شما'
        };
        setIsLocating(false);
        setHasLiveLocation(true);
        setLiveUserLocation(nextLoc);
        setGeoFeedback({
          type: 'success',
          message: 'موقعیت فعلی شما دریافت شد و فاصله تا سالن‌ها محاسبه گردید.'
        });
        onUpdateUserLocation?.(nextLoc);

        const map = mapInstanceRef.current;
        if (map) {
          map.flyTo([nextLoc.lat, nextLoc.lng], 13, { duration: 0.9 });
        }
      },
      (err) => {
        setIsLocating(false);
        let msg = 'دریافت موقعیت مکانی انجام نشد.';
        if (err.code === err.PERMISSION_DENIED) {
          msg =
            'دسترسی به موقعیت مکانی توسط مرورگر رد شد. همچنان می‌توانید شهر و منطقه را جست‌وجو کنید.';
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          msg = 'موقعیت مکانی دستگاه در دسترس نیست.';
        } else if (err.code === err.TIMEOUT) {
          msg = 'زمان دریافت موقعیت مکانی به پایان رسید. دوباره تلاش کنید.';
        }
        setGeoFeedback({ type: 'error', message: msg });
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  };

  const handleFocusSalon = (salon: NormalizedSalon) => {
    setActiveSalonId(salon.id);
    const map = mapInstanceRef.current;
    if (map) {
      map.flyTo([salon.resolvedLat, salon.resolvedLng], 14, { duration: 0.7 });
    }
    const entry = markersByIdRef.current.get(salon.id);
    if (entry) {
      entry.marker.openPopup();
    }
  };

  const handleResetAllMapFilters = () => {
    setActiveCity('همه شهرها');
    setDistrictSearch('');
    if (!lockedGender) {
      setGenderFilter('all');
    }
    onResetParentFilters?.();
  };

  return (
    <div
      className={`rounded-3xl overflow-hidden border border-[#EAE4F2] bg-white text-[#241C33] shadow-sm ${className}`}
    >
      {/* Map Search, Filter & Geolocation Controls Bar */}
      <div className="p-3 sm:p-4 bg-[#FAF8FB] border-b border-[#EAE4F2] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* City selector + District/Name search */}
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[230px]">
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-[#E5DFF0] text-xs shadow-2xs">
              <MapPin className="w-4 h-4 text-[#472C70] shrink-0" />
              <label htmlFor="zibano-map-city" className="font-bold text-[#241C33] sr-only">
                انتخاب شهر
              </label>
              <select
                id="zibano-map-city"
                value={activeCity}
                onChange={(e) => {
                  const nextCity = e.target.value;
                  setActiveCity(nextCity);
                  onCityFilterChange?.(nextCity);
                }}
                className="bg-transparent text-[#472C70] font-bold focus:outline-none cursor-pointer"
              >
                {availableCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative flex-1 min-w-[170px] max-w-xs">
              <input
                type="text"
                value={districtSearch}
                onChange={(e) => setDistrictSearch(e.target.value)}
                placeholder="جست‌وجوی منطقه، محله یا نام سالن..."
                className="w-full bg-white border border-[#E5DFF0] rounded-xl pr-8 pl-7 py-1.5 text-xs font-medium text-[#241C33] placeholder:text-[#8E84A1] focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20 focus:border-[#5A3E8C]"
              />
              <Search className="w-3.5 h-3.5 text-[#8E84A1] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              {districtSearch && (
                <button
                  type="button"
                  onClick={() => setDistrictSearch('')}
                  aria-label="پاک کردن جست‌وجو"
                  className="absolute left-2 top-1/2 -translate-y-1/2 text-[#8E84A1] hover:text-[#241C33] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Gender Filter (shown unless page already locks gender) + User Geolocation */}
          <div className="flex flex-wrap items-center gap-2">
            {!lockedGender ? (
              <div className="inline-flex items-center gap-1 p-1 bg-white rounded-xl border border-[#E5DFF0] text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setGenderFilter('all');
                    onGenderFilterChange?.('all');
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                    genderFilter === 'all'
                      ? 'bg-[#472C70] text-white'
                      : 'text-[#645B75] hover:text-[#241C33]'
                  }`}
                >
                  همه
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGenderFilter('women');
                    onGenderFilterChange?.('women');
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                    genderFilter === 'women'
                      ? 'bg-[#B76E79] text-white'
                      : 'text-[#645B75] hover:text-[#241C33]'
                  }`}
                >
                  بانوان
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGenderFilter('men');
                    onGenderFilterChange?.('men');
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                    genderFilter === 'men'
                      ? 'bg-[#2E3573] text-white'
                      : 'text-[#645B75] hover:text-[#241C33]'
                  }`}
                >
                  آقایان
                </button>
              </div>
            ) : (
              <span
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                  lockedGender === 'women'
                    ? 'bg-[#F9EBEE] text-[#7A437A] border-[#E8C5CD]'
                    : 'bg-[#EAF0F9] text-[#2E3573] border-[#C9D7EC]'
                }`}
              >
                {lockedGender === 'women' ? 'فقط سالن‌های بانوان' : 'فقط سالن‌های آقایان'}
              </span>
            )}

            <button
              type="button"
              onClick={handleGetLocation}
              disabled={isLocating}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#E5DFF0] text-xs font-bold text-[#2E3573] hover:bg-[#EAF0F9] disabled:opacity-60 flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
            >
              <Navigation
                className={`w-3.5 h-3.5 text-[#5A3E8C] ${isLocating ? 'animate-spin' : ''}`}
              />
              <span>{isLocating ? 'در حال دریافت...' : 'موقعیت من'}</span>
            </button>
          </div>
        </div>

        {/* Inline Geolocation Feedback */}
        {geoFeedback && (
          <div
            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[11px] font-medium border ${
              geoFeedback.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-amber-50 text-amber-900 border-amber-200'
            }`}
          >
            <span className="flex items-center gap-1.5">
              {geoFeedback.type === 'success' ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              )}
              <span>{geoFeedback.message}</span>
            </span>
            <button
              type="button"
              onClick={() => setGeoFeedback(null)}
              className="text-current/70 hover:text-current cursor-pointer"
              aria-label="بستن پیام"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Real OpenStreetMap + Leaflet Canvas (isolated z-index so modals/navbar stay on top) */}
      <div className={`relative w-full isolate z-0 ${compact ? 'h-72' : 'h-[360px] sm:h-[420px]'}`}>
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* Empty filter overlay */}
        {displayedSalons.length === 0 && (
          <div className="absolute inset-0 z-10 bg-white/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center space-y-2.5">
            <MapPin className="w-8 h-8 text-[#C8A262]" />
            <p className="text-sm font-bold text-[#241C33]">
              هیچ سالنی با فیلتر فعلی روی نقشه یافت نشد
            </p>
            {(sourceSalons.length > 0 || onResetParentFilters) && (
              <button
                type="button"
                onClick={handleResetAllMapFilters}
                className="px-3.5 py-1.5 rounded-xl bg-[#472C70] text-white text-xs font-bold hover:bg-[#5A3E8C] transition-colors cursor-pointer"
              >
                نمایش همه سالن‌ها روی نقشه
              </button>
            )}
          </div>
        )}
      </div>

      {/* Quick Salon Switcher Strip when multiple salons match */}
      {displayedSalons.length > 1 && (
        <div className="px-4 py-2.5 bg-[#FAF8FB] border-t border-[#EAE4F2] flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-bold text-[#645B75] whitespace-nowrap shrink-0">
            سالن‌های روی نقشه ({displayedSalons.length}):
          </span>
          {displayedSalons.map((salon) => {
            const isSelected = activeSalon?.id === salon.id;
            return (
              <button
                key={salon.id}
                type="button"
                onClick={() => handleFocusSalon(salon)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#472C70] text-white border-[#472C70]'
                    : 'bg-white text-[#4E4660] border-[#E5DFF0] hover:border-[#5A3E8C]'
                }`}
              >
                {salon.name} ({salon.district})
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Salon Details & Quick Booking Card */}
      {activeSalon && (
        <div className="p-4 bg-white border-t border-[#EAE4F2] space-y-3 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F3EEF9] shrink-0 border border-[#EAE4F2]">
                <img
                  src={resolveSalonImage(activeSalon.imageUrl, activeSalon.gender)}
                  alt={activeSalon.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-extrabold text-sm text-[#241C33]">
                    {activeSalon.name}
                  </h3>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                      activeSalon.gender === 'women'
                        ? 'bg-[#F9EBEE] text-[#7A437A]'
                        : 'bg-[#EAF0F9] text-[#2E3573]'
                    }`}
                  >
                    {activeSalon.gender === 'women'
                      ? 'بانوان'
                      : activeSalon.gender === 'men'
                      ? 'آقایان'
                      : 'بانوان و آقایان'}
                  </span>
                </div>
                <div className="text-[#645B75] text-[11px] flex flex-wrap items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#C8A262]" />
                  <span>
                    {activeSalon.city}، {activeSalon.district}
                  </span>
                  <span>·</span>
                  <span>مسئول: {activeSalon.ownerName}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 self-start sm:self-center bg-[#FAF5EB] text-[#6E5120] px-2.5 py-1 rounded-lg font-bold shrink-0 border border-[#E5D7BC]">
              <Star className="w-3.5 h-3.5 fill-[#C8A262] text-[#C8A262]" />
              <span className="tabular-nums">{activeSalon.rating}</span>
            </div>
          </div>

          {(() => {
            const distKm = calculateDistanceKm(
              effectiveUserLocation.lat,
              effectiveUserLocation.lng,
              activeSalon.resolvedLat,
              activeSalon.resolvedLng
            );
            const travelTimes = estimateTravelTimes(distKm);

            return (
              <div className="grid grid-cols-3 gap-2 bg-[#FAF8FB] p-2.5 rounded-xl border border-[#EAE4F2] text-center text-[11px]">
                <div>
                  <span className="text-[#645B75] block text-[10px]">
                    {hasLiveLocation ? 'فاصله تا شما:' : 'فاصله تا مبدا نمونه:'}
                  </span>
                  <strong className="text-[#241C33] font-bold tabular-nums">
                    {distKm} کیلومتر
                  </strong>
                </div>
                <div className="border-r border-l border-[#EAE4F2] px-1">
                  <span className="text-[#645B75] text-[10px] flex items-center justify-center gap-1">
                    <Car className="w-3 h-3 text-[#472C70]" />
                    با خودرو:
                  </span>
                  <strong className="text-[#472C70] font-bold tabular-nums">
                    حدود {travelTimes.carMinutes} دقیقه
                  </strong>
                </div>
                <div>
                  <span className="text-[#645B75] text-[10px] flex items-center justify-center gap-1">
                    <Footprints className="w-3 h-3 text-[#2E3573]" />
                    پیاده‌روی:
                  </span>
                  <strong className="text-[#2E3573] font-bold tabular-nums">
                    حدود {travelTimes.walkMinutes} دقیقه
                  </strong>
                </div>
              </div>
            );
          })()}

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => onBookSalon(activeSalon)}
              className="flex-1 min-w-[140px] py-2 px-3 bg-[#472C70] hover:bg-[#5A3E8C] text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#E7D8B9]" />
              <span>رزرو آنلاین نوبت</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectSalon(activeSalon)}
              className="py-2 px-4 bg-[#FAF8FB] hover:bg-[#F3EEF9] text-[#241C33] border border-[#EAE4F2] font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>مشاهده جزئیات سالن</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#5A3E8C]" />
            </button>
          </div>
        </div>
      )}

      {/* Footer Info & Experimental Coordinates Disclosure */}
      <div className="px-4 py-2.5 bg-[#FAF8FB] border-t border-[#EAE4F2] text-[11px] text-[#645B75] flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[#C8A262] shrink-0" />
          <span>
            مختصات مکانی سالن‌ها آزمایشی (نمونه) هستند و موقعیت واقعی ثبت‌محضری سالن‌ها محسوب نمی‌شوند.
          </span>
        </span>
        <span className="text-[#472C70] font-bold whitespace-nowrap">
          مجموع {displayedSalons.length} سالن {activeCity === 'همه شهرها' ? 'در نقشه' : `در ${activeCity}`}
        </span>
      </div>
    </div>
  );
};
