import { YStack } from '@tamagui/core'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { Text } from '../ui/Text'

interface AuthFormProps {
  mode: 'signin' | 'signup'
  onSubmit: (data: { email: string; password: string }) => void
}

export function AuthForm({ mode, onSubmit }: AuthFormProps) {
  return (
    <YStack gap="$4" padding="$4">
      <Text fontSize="$6" fontWeight="bold" textAlign="center">
        {mode === 'signin' ? 'Sign In' : 'Sign Up'}
      </Text>
      
      <Input placeholder="Email" keyboardType="email-address" />
      <Input placeholder="Password" secureTextEntry />
      
      <Button onPress={() => onSubmit({ email: '', password: '' })}>
        {mode === 'signin' ? 'Sign In' : 'Create Account'}
      </Button>
    </YStack>
  )
}