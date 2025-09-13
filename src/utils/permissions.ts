// Permission utilities for native features
import { Platform } from 'react-native'
import * as MediaLibrary from 'expo-media-library'
import * as Camera from 'expo-camera'
import * as Notifications from 'expo-notifications'
import * as Location from 'expo-location'
import * as Contacts from 'expo-contacts'
import { Permission, PermissionStatus } from '@/types/global'

// Permission status mapping
export const mapPermissionStatus = (status: string): PermissionStatus => {
  switch (status) {
    case 'granted':
      return 'granted'
    case 'denied':
      return 'denied'
    case 'undetermined':
      return 'undetermined'
    default:
      return 'restricted'
  }
}

// Camera permissions
export const requestCameraPermission = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Camera.requestCameraPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error requesting camera permission:', error)
    return 'denied'
  }
}

export const getCameraPermissionStatus = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Camera.getCameraPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error getting camera permission status:', error)
    return 'denied'
  }
}

// Microphone permissions
export const requestMicrophonePermission = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Camera.requestMicrophonePermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error requesting microphone permission:', error)
    return 'denied'
  }
}

export const getMicrophonePermissionStatus = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Camera.getMicrophonePermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error getting microphone permission status:', error)
    return 'denied'
  }
}

// Media library permissions (for saving recordings/photos)
export const requestMediaLibraryPermission = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await MediaLibrary.requestPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error requesting media library permission:', error)
    return 'denied'
  }
}

export const getMediaLibraryPermissionStatus = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await MediaLibrary.getPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error getting media library permission status:', error)
    return 'denied'
  }
}

// Notifications permissions
export const requestNotificationPermission = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Notifications.requestPermissionsAsync({
      ios: {
        allowAlert: true,
        allowBadge: true,
        allowSound: true,
        allowAnnouncements: true,
      },
    })
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error requesting notification permission:', error)
    return 'denied'
  }
}

export const getNotificationPermissionStatus = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Notifications.getPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error getting notification permission status:', error)
    return 'denied'
  }
}

// Location permissions
export const requestLocationPermission = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error requesting location permission:', error)
    return 'denied'
  }
}

export const getLocationPermissionStatus = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Location.getForegroundPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error getting location permission status:', error)
    return 'denied'
  }
}

// Contacts permissions
export const requestContactsPermission = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Contacts.requestPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error requesting contacts permission:', error)
    return 'denied'
  }
}

export const getContactsPermissionStatus = async (): Promise<PermissionStatus> => {
  try {
    const { status } = await Contacts.getPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error getting contacts permission status:', error)
    return 'denied'
  }
}

// Photo library permissions (iOS specific)
export const requestPhotosPermission = async (): Promise<PermissionStatus> => {
  if (Platform.OS !== 'ios') {
    return await requestMediaLibraryPermission()
  }
  
  try {
    const { status } = await MediaLibrary.requestPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error requesting photos permission:', error)
    return 'denied'
  }
}

export const getPhotosPermissionStatus = async (): Promise<PermissionStatus> => {
  if (Platform.OS !== 'ios') {
    return await getMediaLibraryPermissionStatus()
  }
  
  try {
    const { status } = await MediaLibrary.getPermissionsAsync()
    return mapPermissionStatus(status)
  } catch (error) {
    console.error('Error getting photos permission status:', error)
    return 'denied'
  }
}

// Generic permission handlers
export const requestPermission = async (permission: Permission): Promise<PermissionStatus> => {
  switch (permission) {
    case 'camera':
      return await requestCameraPermission()
    case 'microphone':
      return await requestMicrophonePermission()
    case 'notifications':
      return await requestNotificationPermission()
    case 'location':
      return await requestLocationPermission()
    case 'contacts':
      return await requestContactsPermission()
    case 'photos':
      return await requestPhotosPermission()
    default:
      return 'denied'
  }
}

export const getPermissionStatus = async (permission: Permission): Promise<PermissionStatus> => {
  switch (permission) {
    case 'camera':
      return await getCameraPermissionStatus()
    case 'microphone':
      return await getMicrophonePermissionStatus()
    case 'notifications':
      return await getNotificationPermissionStatus()
    case 'location':
      return await getLocationPermissionStatus()
    case 'contacts':
      return await getContactsPermissionStatus()
    case 'photos':
      return await getPhotosPermissionStatus()
    default:
      return 'denied'
  }
}

// Check multiple permissions at once
export const checkMultiplePermissions = async (
  permissions: Permission[]
): Promise<Record<Permission, PermissionStatus>> => {
  const results: Record<Permission, PermissionStatus> = {} as any
  
  for (const permission of permissions) {
    results[permission] = await getPermissionStatus(permission)
  }
  
  return results
}

// Request multiple permissions at once
export const requestMultiplePermissions = async (
  permissions: Permission[]
): Promise<Record<Permission, PermissionStatus>> => {
  const results: Record<Permission, PermissionStatus> = {} as any
  
  for (const permission of permissions) {
    results[permission] = await requestPermission(permission)
  }
  
  return results
}

// Permission helpers
export const isPermissionGranted = (status: PermissionStatus): boolean => {
  return status === 'granted'
}

export const isPermissionDenied = (status: PermissionStatus): boolean => {
  return status === 'denied'
}

export const isPermissionUndetermined = (status: PermissionStatus): boolean => {
  return status === 'undetermined'
}

export const canRequestPermission = (status: PermissionStatus): boolean => {
  return status === 'undetermined'
}

// Permission rationale messages
export const getPermissionRationale = (permission: Permission): string => {
  const rationales: Record<Permission, string> = {
    camera: 'Camera access is needed to take photos and record videos for your content.',
    microphone: 'Microphone access is needed to record audio for your content.',
    notifications: 'Notifications help you stay updated with your content creation progress and reminders.',
    location: 'Location access helps us provide location-based features and analytics.',
    contacts: 'Contacts access allows you to easily share your content with friends.',
    photos: 'Photos access is needed to save your content to your photo library.',
  }
  
  return rationales[permission] || 'This permission is needed for app functionality.'
}

// Settings app redirect helpers
export const openAppSettings = async (): Promise<void> => {
  try {
    if (Platform.OS === 'ios') {
      // On iOS, this will open the app's settings page
      await Notifications.openNotificationSettingsAsync()
    } else {
      // On Android, we would use Linking to open app settings
      // This is a placeholder as the actual implementation depends on the Android setup
      console.log('Opening app settings...')
    }
  } catch (error) {
    console.error('Error opening app settings:', error)
  }
}

// Permission flow helpers
export const handlePermissionFlow = async (
  permission: Permission,
  onGranted?: () => void,
  onDenied?: () => void,
  onRestricted?: () => void
): Promise<PermissionStatus> => {
  try {
    // First check current status
    let status = await getPermissionStatus(permission)
    
    // If undetermined, request permission
    if (status === 'undetermined') {
      status = await requestPermission(permission)
    }
    
    // Handle the result
    switch (status) {
      case 'granted':
        onGranted?.()
        break
      case 'denied':
        onDenied?.()
        break
      case 'restricted':
        onRestricted?.()
        break
    }
    
    return status
  } catch (error) {
    console.error(`Error handling permission flow for ${permission}:`, error)
    onDenied?.()
    return 'denied'
  }
}

// Content creation specific permission checks
export const checkContentCreationPermissions = async (): Promise<{
  camera: PermissionStatus
  microphone: PermissionStatus
  mediaLibrary: PermissionStatus
}> => {
  const [camera, microphone, mediaLibrary] = await Promise.all([
    getCameraPermissionStatus(),
    getMicrophonePermissionStatus(),
    getMediaLibraryPermissionStatus(),
  ])
  
  return { camera, microphone, mediaLibrary }
}

export const requestContentCreationPermissions = async (): Promise<{
  camera: PermissionStatus
  microphone: PermissionStatus
  mediaLibrary: PermissionStatus
}> => {
  const [camera, microphone, mediaLibrary] = await Promise.all([
    requestCameraPermission(),
    requestMicrophonePermission(),
    requestMediaLibraryPermission(),
  ])
  
  return { camera, microphone, mediaLibrary }
}

export const hasAllContentCreationPermissions = (permissions: {
  camera: PermissionStatus
  microphone: PermissionStatus
  mediaLibrary: PermissionStatus
}): boolean => {
  return Object.values(permissions).every(status => status === 'granted')
}

// Permission constants
export const REQUIRED_PERMISSIONS: Permission[] = ['camera', 'microphone', 'photos']
export const OPTIONAL_PERMISSIONS: Permission[] = ['notifications', 'location']

// Export permission utilities
export const permissionUtils = {
  request: requestPermission,
  getStatus: getPermissionStatus,
  checkMultiple: checkMultiplePermissions,
  requestMultiple: requestMultiplePermissions,
  isGranted: isPermissionGranted,
  isDenied: isPermissionDenied,
  canRequest: canRequestPermission,
  getRationale: getPermissionRationale,
  openSettings: openAppSettings,
  handleFlow: handlePermissionFlow,
}