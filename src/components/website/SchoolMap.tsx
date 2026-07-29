import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Compass, AlertCircle, ExternalLink, RefreshCw, CheckCircle2 } from 'lucide-react';
import { Language } from '../../types';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import donBoscoLogo from '../../assets/don-bosco-logo-png_seeklogo-496834.png';

interface SchoolMapProps {
  currentLang: Language;
}

// Don Bosco Locations in Cambodia
const DON_BOSCO_LOCATIONS = [
  {
    id: 'poipet',
    name: 'Don Bosco Technical & Academic School Poipet',
    lat: 13.6586,
    lng: 102.5642,
    address: 'Palilai Village, Poipet Commune, O’chrov District, Banteay Meanchey',
    isMain: true
  },
  {
    id: 'phnompenh',
    name: 'Don Bosco Technical School Phnom Penh',
    lat: 11.5793,
    lng: 104.8778,
    address: 'Phum Chres, Sangkat Phnom Penh Thmey, Khan Sen Sok, Phnom Penh',
  },
  {
    id: 'sihanoukville',
    name: 'Don Bosco Technical School Sihanoukville',
    lat: 10.6128,
    lng: 103.5414,
    address: 'Phum 5, Sangkat 4, Mittapheap District, Preah Sihanouk',
  },
  {
    id: 'kep',
    name: 'Don Bosco Technical School Kep',
    lat: 10.4907,
    lng: 104.3013,
    address: 'Phum Thmey, Sangkat Prey Thom, Kep Municipality, Kep',
  },
  {
    id: 'battambang',
    name: 'Don Bosco Vocational Center Battambang',
    lat: 13.0886,
    lng: 103.1813,
    address: 'Phum Sala Balat, Sangkat O\'Mal, Battambang',
  }
];

const MAIN_LOCATION = DON_BOSCO_LOCATIONS[0];

// Custom icon using clean SVG teardrop pin
const donBoscoIcon = new L.DivIcon({
  className: 'custom-donbosco-marker bg-transparent border-0',
  html: `
    <div style="position: relative; width: 36px; height: 48px; filter: drop-shadow(0px 3px 6px rgba(0,0,0,0.3));">
      <svg viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
        <path d="M16 0C7.16344 0 0 7.16344 0 16C0 26 16 40 16 40C16 40 32 26 32 16C32 7.16344 24.8366 0 16 0Z" fill="#1E3A8A" stroke="white" stroke-width="2"/>
        <circle cx="16" cy="16" r="6" fill="white"/>
      </svg>
    </div>
  `,
  iconSize: [36, 48],
  iconAnchor: [18, 48],
  popupAnchor: [0, -48],
});

const userIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Component to handle map view updates
const MapUpdater = ({ userLocation, isActive }: { userLocation: {lat: number, lng: number} | null, isActive: boolean }) => {
  const map = useMap();
  
  useEffect(() => {
    if (isActive && userLocation) {
      // Create bounds that include main location and user location
      const bounds = L.latLngBounds([
        [MAIN_LOCATION.lat, MAIN_LOCATION.lng],
        [userLocation.lat, userLocation.lng]
      ]);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [userLocation, isActive, map]);

  return null;
};

export const SchoolMap: React.FC<SchoolMapProps> = ({ currentLang }) => {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'locating' | 'active' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [distanceKm, setDistanceKm] = useState<number | null>(null);

  // Calculate distance between two coordinates in km (Haversine formula)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return parseFloat((R * c).toFixed(2));
  };

  const handleGetLiveLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('error');
      setErrorMessage(currentLang === 'kh' ? 'ឧបករណ៍របស់អ្នកមិនគាំទ្រ GPS ទេ' : 'Geolocation is not supported by your browser');
      return;
    }

    setLocationStatus('locating');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userPos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserLocation(userPos);
        setLocationStatus('active');
        
        const dist = calculateDistance(userPos.lat, userPos.lng, MAIN_LOCATION.lat, MAIN_LOCATION.lng);
        setDistanceKm(dist);
      },
      (error) => {
        console.error('Location error:', error);
        setLocationStatus('error');
        if (error.code === error.PERMISSION_DENIED) {
          setErrorMessage(currentLang === 'kh' ? 'ការអនុញ្ញាតទីតាំងត្រូវ បានបដិសេធ' : 'Location access denied. Please enable location permissions.');
        } else {
          setErrorMessage(currentLang === 'kh' ? 'មិនអាចស្វែងរកទីតាំងបច្ចុប្បន្នបានទេ' : 'Unable to retrieve your current location.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const openGoogleMapsDirections = () => {
    window.open('https://maps.app.goo.gl/C2ShbVCyz6ktAap59', '_blank');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden space-y-0">
      
      {/* Header bar */}
      <div className="p-4 sm:p-6 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 z-20 relative">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-blue-600 rounded-lg text-white">
              <Compass className="w-4 h-4 animate-spin-slow" />
            </span>
            <h3 className={`font-bold text-base sm:text-lg ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ទីតាំងដុនបូស្កូនៅកម្ពុជា និងទីតាំងផ្ទាល់' : 'Don Bosco Campuses & Live Navigation'}
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            {MAIN_LOCATION.name} • {MAIN_LOCATION.address}
          </p>
        </div>

        {/* Live GPS Action controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleGetLiveLocation}
            disabled={locationStatus === 'locating'}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-md active:scale-95 ${
              locationStatus === 'active'
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {locationStatus === 'locating' ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>{currentLang === 'kh' ? 'កំពុងស្វែងរក GPS...' : 'Locating GPS...'}</span>
              </>
            ) : locationStatus === 'active' ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{currentLang === 'kh' ? 'ទីតាំងផ្ទាល់ (ផ្សាយផ្ទាល់)' : 'Live GPS Active'}</span>
              </>
            ) : (
              <>
                <Navigation className="w-3.5 h-3.5" />
                <span>{currentLang === 'kh' ? 'រកទីតាំងខ្ញុំបច្ចុប្បន្ន' : 'Locate My Position'}</span>
              </>
            )}
          </button>
          <button
            onClick={openGoogleMapsDirections}
            className="flex items-center gap-1 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold transition"
          >
            <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
            <span>{currentLang === 'kh' ? 'ទិសដៅចរាចរណ៍' : 'Get Directions'}</span>
          </button>
        </div>
      </div>

      {/* Distance Banner if GPS is Active */}
      {locationStatus === 'active' && userLocation && distanceKm !== null && (
        <div className="bg-emerald-50 border-b border-emerald-100 p-3.5 px-6 text-emerald-900 flex items-center justify-between text-xs animate-in slide-in-from-top-2 duration-300 relative z-20">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <p>
              <strong>{currentLang === 'kh' ? 'ចំងាយពីទីតាំងអ្នកមកសាលា:' : 'Distance to Don Bosco Poipet:'}</strong>{' '}
              <span className="text-sm font-black text-emerald-800">{distanceKm} km</span>
            </p>
          </div>
          <p className="text-[11px] text-emerald-700 hidden sm:block">
            {currentLang === 'kh' ? 'បង្ហាញទីតាំងអ្នក និងសាលារៀននៅលើផែនទី' : 'Showing live position and school location'}
          </p>
        </div>
      )}

      {/* Error Banner if location fails */}
      {locationStatus === 'error' && (
        <div className="bg-rose-50 border-b border-rose-100 p-3 px-6 text-rose-800 flex items-center gap-2 text-xs relative z-20">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Map Rendering Container */}
      <div className="relative w-full h-[400px] lg:h-[500px] bg-slate-100 z-10">
        <MapContainer 
          center={[12.5657, 104.9910]} // Center of Cambodia
          zoom={7} 
          style={{ width: '100%', height: '100%', zIndex: 10 }}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {DON_BOSCO_LOCATIONS.map((loc) => (
            <Marker key={loc.id} position={[loc.lat, loc.lng]} icon={donBoscoIcon}>
              <Popup>
                <div className="font-sans">
                  <h4 className="font-bold text-sm text-blue-900">{loc.name}</h4>
                  <p className="text-xs text-slate-600 mt-1">{loc.address}</p>
                </div>
              </Popup>
            </Marker>
          ))}

          {userLocation && (
            <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
              <Popup>
                <span className="font-bold text-sm text-rose-600">
                  {currentLang === 'kh' ? 'ទីតាំងរបស់អ្នក' : 'Your Location'}
                </span>
              </Popup>
            </Marker>
          )}

          <MapUpdater userLocation={userLocation} isActive={locationStatus === 'active'} />
        </MapContainer>

        {/* Floating Live GPS Status Card Overlay */}
        <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-sm bg-slate-900/95 text-white p-4 rounded-2xl border border-slate-700/80 backdrop-blur-md shadow-2xl space-y-2.5 z-50 animate-in fade-in slide-in-from-bottom-2 duration-300" style={{ zIndex: 1000 }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-blue-400">
              <MapPin className="w-4 h-4 text-rose-500 animate-bounce" />
              <span>Don Bosco Technical School Poipet</span>
            </div>
            <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold rounded-full">
              Main Campus
            </span>
          </div>

          {userLocation && distanceKm !== null ? (
            <div className="p-2.5 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-emerald-300 font-semibold">Your Live GPS:</span>
                <span className="text-emerald-400 font-bold">{userLocation.lat.toFixed(4)}°, {userLocation.lng.toFixed(4)}°</span>
              </div>
              <div className="flex items-center justify-between text-slate-200">
                <span>Distance to Campus:</span>
                <strong className="text-emerald-400 text-sm font-black">{distanceKm} km</strong>
              </div>
            </div>
          ) : (
            <p className="text-[11px] text-slate-300">
              Click <strong>"Locate My Position"</strong> above to pinpoint your current location & distance to Don Bosco Poipet.
            </p>
          )}

          <button
            onClick={openGoogleMapsDirections}
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition active:scale-95"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>{currentLang === 'kh' ? 'បើក Google Maps នាំផ្លូវទិសដៅ' : 'Open Google Maps Navigation'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
