// Expo Router navigation types
export type TabsParamList = {
  index: undefined        // Home tab
  boxes: undefined        // Boxes tab  
  progress: undefined     // Progress tab
  profile: undefined      // Profile tab
}

export type AuthParamList = {
  login: undefined
  register: undefined
  'forgot-password': undefined
}

export type BoxesParamList = {
  index: undefined                                      // Boxes list
  'box/[id]': { id: string }                           // Box detail
  'create-box': undefined                              // Create new box
  'edit-box/[id]': { id: string }                      // Edit box
  
  // Content creation flows
  'create-idea': { boxId?: string }
  'create-rough-script': { boxId: string; ideaId: string }
  'create-refined-script': { boxId: string; roughScriptId: string }
  'create-bullet-points': { boxId: string; refinedScriptId: string }
  'create-captions': { boxId: string; bulletPointsId: string }
  'create-notes': { boxId: string; captionsId: string }
}

export type ProfileParamList = {
  index: undefined         // Profile home
  settings: undefined
  subscription: undefined
  help: undefined
  about: undefined
}

// Screen names for type safety
export const Screens = {
  // Root screens
  index: '/' as const,
  
  // Auth screens
  login: '/(auth)/login' as const,
  register: '/(auth)/register' as const,
  forgotPassword: '/(auth)/forgot-password' as const,
  
  // Tab screens
  home: '/(tabs)/' as const,
  boxes: '/(tabs)/boxes' as const,
  progress: '/(tabs)/progress' as const,
  profile: '/(tabs)/profile' as const,
  
  // Box screens
  boxDetail: '/(tabs)/boxes/box/[id]' as const,
  createBox: '/(tabs)/boxes/create-box' as const,
  editBox: '/(tabs)/boxes/edit-box/[id]' as const,
  
  // Profile screens
  profileSettings: '/(tabs)/profile/settings' as const,
  profileSubscription: '/(tabs)/profile/subscription' as const,
  profileHelp: '/(tabs)/profile/help' as const,
  profileAbout: '/(tabs)/profile/about' as const,
} as const