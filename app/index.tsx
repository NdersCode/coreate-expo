import { useEffect } from 'react'
import { router } from 'expo-router'
import { View, Text, StyleSheet } from 'react-native'

export default function Index() {
  useEffect(() => {
    // For now, redirect to auth
    // In the future, this would check auth state and redirect accordingly
    setTimeout(() => {
      router.replace('/(auth)/login')
    }, 1000)
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Coreate</Text>
      <Text style={styles.subtitle}>Loading...</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8B5CF6',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    marginTop: 8,
  },
})