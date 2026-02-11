
import { PropsWithChildren, useEffect } from "react"
import { AppState } from "react-native"
import { usePermissionStore } from "../store/permissions/usePermissionStore"
import { NavigationProp, useNavigation } from "@react-navigation/native"
import { RootStackParams } from "../navigation/StackNavigator"

export const PermissionsChecker = ({ children } : PropsWithChildren) => {
    const { locationStatus, checkLocationPermission } = usePermissionStore()
    const navigation = useNavigation<NavigationProp<RootStackParams>>()

    // Revisar el estatus del permiso de localización, se redirige a alguna Screen
    useEffect(() => {
        if (locationStatus === 'granted') {
            // navigation.navigate('MapScreen')
            navigation.reset({
                routes: [{ name: 'MapScreen' }]
            })
        } else if (locationStatus === 'undetermined') {
            // navigation.navigate('PermissionScreen')
            navigation.reset({
                routes: [{ name: 'PermissionScreen' }]
            })
        }
    }, [locationStatus])

    // Revisa el permiso del estatus al iniciar la app
    useEffect(() => {
        checkLocationPermission()
    }, [])

    // Revisa el permiso del estatus si la app esta activa
    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            if (nextAppState === 'active') {
                checkLocationPermission()
            }
        })
        return () => {
            // Elimina el permiso de localización si se cierra la aplicación
            subscription.remove()
        }
    }, [])

    return (
    <>
      {children}
    </>
  )
}

