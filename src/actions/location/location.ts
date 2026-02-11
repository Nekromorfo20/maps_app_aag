import Geolocation from "@react-native-community/geolocation";
import { Location } from "../../infraestructure/interfaces/location";

// Obtener posicion actual del dispositivo
export const getCurrentLocation = async () : Promise<Location> => {
    return new Promise((resolve, reject) => {
        Geolocation.getCurrentPosition(info => {
            resolve({
                latitude: info.coords.latitude,
                longitude: info.coords.longitude
            })
        }, (error) => {
            console.log("Can't get location")
            reject(error)
        }, {
            enableHighAccuracy: true
        })
    })
}

// Obtener constantemente la posicion del usuario
export const watchCurrentLocation = (locationCallback : (location : Location) => void) : number => {
    return Geolocation.watchPosition(info => {
        locationCallback({
            latitude: info.coords.latitude,
            longitude: info.coords.longitude
        })
    }, (error) => {
            throw new Error("can't get watch position")
    }, {
        enableHighAccuracy: true
    })
}

// Limpiar la posición de la localización
export const clearWatchLocation = (watchId : number) => Geolocation.clearWatch(watchId)
