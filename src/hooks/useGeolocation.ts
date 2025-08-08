import { useState, useEffect } from 'react';

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
}

export const useGeolocation = (): GeolocationState => {
  const [location, setLocation] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    error: null
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation(state => ({ ...state, error: 'Geolocation is not supported by this browser.' }));
      return;
    }

    const success = (position: GeolocationPosition) => {
      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        error: null
      });
    };

    const error = () => {
      setLocation(state => ({ ...state, error: 'Unable to retrieve your location.' }));
    };

    navigator.geolocation.getCurrentPosition(success, error);
  }, []);

  return location;
};