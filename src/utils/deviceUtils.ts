import {Dimensions, Platform} from 'react-native';
import {useState, useEffect} from 'react';

export interface DeviceInfo {
  isTablet: boolean;
  isPhone: boolean;
  screenWidth: number;
  screenHeight: number;
  deviceType: 'phone' | 'tablet';
}

export const getDeviceInfo = (): DeviceInfo => {
  const {width, height} = Dimensions.get('window');
  
  // iPad detection: iOS devices with width >= 768px are considered tablets
  // This covers iPad Mini (768px), iPad (768px), iPad Air (820px), iPad Pro (834px+)
  const isTablet = Platform.OS === 'ios' && width >= 768;
  
  return {
    isTablet,
    isPhone: !isTablet,
    screenWidth: width,
    screenHeight: height,
    deviceType: isTablet ? 'tablet' : 'phone',
  };
};

// Responsive breakpoints
export const BREAKPOINTS = {
  phone: 0,
  tablet: 768,
} as const;

// Helper function to get responsive values
export const getResponsiveValue = <T>(phoneValue: T, tabletValue: T): T => {
  const {isTablet} = getDeviceInfo();
  return isTablet ? tabletValue : phoneValue;
};

// Hook for responsive values that updates on orientation change
export const useResponsiveValue = <T>(phoneValue: T, tabletValue: T): T => {
  const [value, setValue] = useState(() => getResponsiveValue(phoneValue, tabletValue));
  
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', () => {
      setValue(getResponsiveValue(phoneValue, tabletValue));
    });
    
    return () => subscription?.remove();
  }, [phoneValue, tabletValue]);
  
  return value;
};

// Hook for device info that updates on orientation change
export const useDeviceInfo = (): DeviceInfo => {
  const [deviceInfo, setDeviceInfo] = useState(() => getDeviceInfo());
  
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', () => {
      setDeviceInfo(getDeviceInfo());
    });
    
    return () => subscription?.remove();
  }, []);
  
  return deviceInfo;
};