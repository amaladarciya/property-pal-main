import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { supabase } from '@/integrations/supabase/client';
import { Loader2, MapPin } from 'lucide-react';

interface PropertyMapProps {
  latitude: number;
  longitude: number;
  address?: string;
  className?: string;
}

export function PropertyMap({ latitude, longitude, address, className = '' }: PropertyMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    const initMap = async () => {
      try {
        // Fetch Mapbox token from edge function
        const { data, error: fetchError } = await supabase.functions.invoke('get-mapbox-token');
        
        if (fetchError || !data?.token) {
          console.error('Failed to fetch Mapbox token:', fetchError);
          setError('Map unavailable');
          setLoading(false);
          return;
        }

        mapboxgl.accessToken = data.token;

        map.current = new mapboxgl.Map({
          container: mapContainer.current!,
          style: 'mapbox://styles/mapbox/streets-v12',
          center: [longitude, latitude],
          zoom: 14,
        });

        // Add navigation controls
        map.current.addControl(
          new mapboxgl.NavigationControl({
            visualizePitch: true,
          }),
          'top-right'
        );

        // Add marker at property location
        const marker = new mapboxgl.Marker({ color: '#C45C3E' })
          .setLngLat([longitude, latitude])
          .addTo(map.current);

        // Add popup if address is provided
        if (address) {
          const popup = new mapboxgl.Popup({ offset: 25 })
            .setHTML(`<div class="p-2 font-medium text-sm">${address}</div>`);
          marker.setPopup(popup);
        }

        map.current.on('load', () => {
          setLoading(false);
        });

      } catch (err) {
        console.error('Error initializing map:', err);
        setError('Failed to load map');
        setLoading(false);
      }
    };

    initMap();

    // Cleanup
    return () => {
      map.current?.remove();
    };
  }, [latitude, longitude, address]);

  if (error) {
    return (
      <div className={`w-full h-full rounded-2xl bg-muted flex items-center justify-center ${className}`} style={{ minHeight: '300px' }}>
        <div className="text-center">
          <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
          <p className="text-muted-foreground">{error}</p>
          {address && (
            <p className="text-sm text-muted-foreground mt-1">{address}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full" style={{ minHeight: '300px' }}>
      {loading && (
        <div className="absolute inset-0 bg-muted rounded-2xl flex items-center justify-center z-10">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      )}
      <div 
        ref={mapContainer} 
        className={`w-full h-full rounded-2xl ${className}`}
        style={{ minHeight: '300px' }}
      />
    </div>
  );
}
