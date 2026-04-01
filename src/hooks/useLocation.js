import { useEffect, useState } from "react";

const useLocation = () => {
  const [location, setLocation] = useState({
    lat: null,
    lon: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
          loading: false,
          error: null,
        });
      },
      (error) => {
        setLocation({
          lat: null,
          lon: null,
          loading: false,
          error: error.message,
        });
      }
    );
  }, []);

  return location;
};

export default useLocation;