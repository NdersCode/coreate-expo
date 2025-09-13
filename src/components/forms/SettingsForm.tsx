import { YStack } from '@tamagui/core'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { Text } from '../ui/Text'

interface SettingsFormProps {
  initialData?: {
    name: string
    email: string
  }
  onSubmit: (data: { name: string; email: string }) => void
}

export function SettingsForm({ initialData, onSubmit }: SettingsFormProps) {
  return (
    <YStack gap="$4" padding="$4">
      <Text fontSize="$6" fontWeight="bold">
        Account Settings
      </Text>
      
      <Input 
        placeholder="Display Name" 
        defaultValue={initialData?.name}
      />
      <Input 
        placeholder="Email Address" 
        defaultValue={initialData?.email}
        keyboardType="email-address"
      />
      
      <Button onPress={() => onSubmit({ name: '', email: '' })}>
        Save Settings
      </Button>
    </YStack>
  )
}