import { View, StyleSheet } from "react-native"
import { Map } from '../../components/maps/Map'
import { useLocationStore } from "../../store/location/useLocationStore"
import { LoadingScreen } from "../loading/LoadingScreen"
import { useEffect } from "react"

export const MapScreen = () => {
  const { lastKnowLocation, getLocation } = useLocationStore()

  useEffect(() => {
    if (lastKnowLocation === null) {
      getLocation()
    }
  }, [])

  // Si no se obtiene la ubicación actual, se retorna pantalla Loading
  if (lastKnowLocation === null) return (<LoadingScreen />)

  return (
    <View style={styles.container}>
     <Map
      initialLocation={lastKnowLocation}
     />
   </View>
  )
}

const styles = StyleSheet.create({
 container: {
   ...StyleSheet.absoluteFillObject
 }
})