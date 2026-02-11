import { create } from "zustand";
import { PermisionStatus } from "../../../infraestructure/interfaces/permissions";
import { checkLocationPermission, requestLocationPermission } from "../../../actions/permissions/location";

interface PermissionState {
    locationStatus : PermisionStatus
    requestLocationPermission: () => Promise<PermisionStatus>
    checkLocationPermission: () => Promise<PermisionStatus>
}

export const usePermissionStore = create<PermissionState>()(set => ({
    // Estatus del permiso GPS por defecto
    locationStatus: 'undetermined',

    // Pedir al usuario que apruebe el uso del permiso de GPS
    requestLocationPermission: async () => {
        const status = await requestLocationPermission()
        set({ locationStatus: status })
        return status
    },
    // Verificar el uso del permiso GPS en la aplaciación
    checkLocationPermission: async () => {
        const status = await checkLocationPermission()
        set({ locationStatus: status })
        return status
    }
}))