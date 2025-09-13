import { Tabs } from 'expo-router'
import { CommonIcon } from '../../../src/shared/components/ui/Icon'

export default function AppLayout() {
  return (
    <Tabs screenOptions={{ 
      headerShown: false,
      tabBarActiveTintColor: '#8B5CF6',
      tabBarInactiveTintColor: '#6B7280',
      tabBarStyle: {
        paddingTop: 8,
        paddingBottom: 24,
        height: 88,
      },
    }}>
      <Tabs.Screen 
        name="home" 
        options={{ 
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <CommonIcon name={focused ? "homeActive" : "home"} size="lg" color="primary" />
          ),
        }} 
      />
      <Tabs.Screen 
        name="boxes" 
        options={{ 
          title: 'Boxes',
          tabBarIcon: ({ focused }) => (
            <CommonIcon name={focused ? "boxesActive" : "boxes"} size="lg" color="primary" />
          ),
        }} 
      />
      <Tabs.Screen 
        name="progress" 
        options={{ 
          title: 'Progress',
          tabBarIcon: ({ focused }) => (
            <CommonIcon name={focused ? "progressActive" : "progress"} size="lg" color="primary" />
          ),
        }} 
      />
      <Tabs.Screen 
        name="profile" 
        options={{ 
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <CommonIcon name={focused ? "profileActive" : "profile"} size="lg" color="primary" />
          ),
        }} 
      />
    </Tabs>
  )
}