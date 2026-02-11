import { Platform } from "react-native"
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from "react-native-maps";
import { Location } from "../../../infraestructure/interfaces/location";
import { FAB } from "../ui/FAB";
import { useEffect, useRef, useState } from "react";
import { useLocationStore } from "../../store/location/useLocationStore";

interface MapProps {
    showsUserLocation? : boolean
    initialLocation : Location
}

export const Map = ({ showsUserLocation=true, initialLocation } : MapProps) => {
  const mapRef = useRef<MapView | null>(null)
  const cameraLocation = useRef<Location>(initialLocation)
  const [isFollowingUser, setIsFollowingUser] = useState(true)
  const [isShowingPolyline, setIsShowingPolyline] = useState(true)

  const {
    lastKnowLocation,
    userLocationList,
    getLocation,
    watchLocation,
    clearWatchLocation
  } = useLocationStore()
  
  const moveCameraToLocation = (location : Location) => {
    if (!mapRef.current) return
    mapRef.current.animateCamera({ center: location })
  }

  const moveToCurrentLocation = async () => {
    if (!lastKnowLocation) moveCameraToLocation(initialLocation)
    const location = await getLocation()
    if (!location) return
    moveCameraToLocation(location)
  }

  // Hacer seguimiento constante del usuario y almacenar las ultimas ubicaciones
  useEffect(() => {
    watchLocation()
    return () => {
      clearWatchLocation()
    }
  }, [])

  // Si la ubicación actual cambia se realiza la animación de movimiento en el Maps
  useEffect(() => {
    if (lastKnowLocation && isFollowingUser) moveCameraToLocation(lastKnowLocation)
  }, [lastKnowLocation, isFollowingUser])

  return (
    <>
      <MapView
        ref={(map) => { mapRef.current = map!}}
        showsUserLocation={showsUserLocation}
        provider={Platform.OS === 'ios' ? undefined : PROVIDER_GOOGLE}
        style={{ flex:1 }}
        onTouchStart={() => setIsFollowingUser(false)}
        region={{
            latitude: cameraLocation.current.latitude,
            longitude: cameraLocation.current.longitude,
            latitudeDelta: 0.015,
            longitudeDelta: 0.0121,
        }}
      >
        {/* Mostrar las polylines para marcar el seguimiento del dispositivo */}
        {isShowingPolyline && (
          <Polyline
            coordinates={userLocationList}
            strokeColor="black"
            strokeWidth={5}
          />
        )}

        {/* Cambiar el icono de la ubicación del dispositivo */}
        {/* <Marker
            coordinate={{
                latitude: 37.78825,
                longitude: -122.4324
            }}
            title="Título del marcador"
            description="Descripción del marcador"
            image={require('../../../assets/marker.png')}
        /> */}
        </MapView>

        <FAB
          iconName={isShowingPolyline ? 'eye-outline' : 'eye-off-outline'}
          onPress={() => setIsShowingPolyline(!isShowingPolyline)}
          style={{
            bottom: 140,
            right: 20,
          }}
        />

        <FAB
          iconName={isFollowingUser ? 'walk-outline' : 'accessibility-outline'}
          onPress={() => setIsFollowingUser(!isFollowingUser)}
          style={{
            bottom: 80,
            right: 20,
          }}
        />

        <FAB
          iconName="compass-outline"
          onPress={moveToCurrentLocation}
          style={{
            bottom: 20,
            right: 20,
          }}
        />
    </>
  )
}
