import { check, openSettings, PERMISSIONS, request, PermissionStatus as RNPermissionStatus } from 'react-native-permissions'
import { PermisionStatus } from '../../infraestructure/interfaces/permissions'
import { Platform } from 'react-native'

// Función para solicitar permisos mediante ventana PopUp
export const requestLocationPermission = async () : Promise<PermisionStatus> => {
    let status : RNPermissionStatus = 'unavailable'
    
    if (Platform.OS === 'ios') {
        status = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE)
    } else if (Platform.OS === 'android') {
        status = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION)
    } else {
        throw new Error('Unsupported platform')
    }

    if (status === 'blocked') {
        await openSettings()
        return await checkLocationPermission()
    }

    const permissionMapper : Record<RNPermissionStatus, PermisionStatus> = {
        granted: 'granted',
        denied: 'denied', 
        blocked: 'blocked' ,
        limited: 'limited',
        unavailable: 'unavailable'
    }

    return permissionMapper[status] ?? 'unavailable'
}

// Función para verificar permisos autorizados en la aplicación
export const checkLocationPermission = async () : Promise<PermisionStatus> => {
    let status : RNPermissionStatus = 'unavailable'

    if (Platform.OS === 'ios') {
        status = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE)
    } else if (Platform.OS === 'android') {
        status = await check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION)
    } else {
        throw new Error('Unsupported platform')
    }

    const permissionMapper : Record<RNPermissionStatus, PermisionStatus> = {
        granted: 'granted',
        denied: 'denied', 
        blocked: 'blocked' ,
        limited: 'limited',
        unavailable: 'unavailable'
    }

    return permissionMapper[status] ?? 'unavailable'
}