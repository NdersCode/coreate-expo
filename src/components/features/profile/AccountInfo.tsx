import { YStack, XStack } from '@tamagui/core'
import { Text } from '../../ui/Text'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'

interface User {
  name: string
  email: string
  avatar?: string
  joinDate: Date
}

interface AccountInfoProps {
  user: User
  onEditProfile: () => void
}

export function AccountInfo({ user, onEditProfile }: AccountInfoProps) {
  return (
    <Card padding="$4">
      <YStack gap="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <Text fontSize="$5" fontWeight="bold">
            Account Information
          </Text>
          <Button size="sm" onPress={onEditProfile}>
            Edit
          </Button>
        </XStack>
        
        <YStack gap="$3">
          <YStack gap="$1">
            <Text fontSize="$3" color="$gray11">
              Name
            </Text>
            <Text fontSize="$4" fontWeight="500">
              {user.name || 'Not set'}
            </Text>
          </YStack>
          
          <YStack gap="$1">
            <Text fontSize="$3" color="$gray11">
              Email
            </Text>
            <Text fontSize="$4" fontWeight="500">
              {user.email}
            </Text>
          </YStack>
          
          <YStack gap="$1">
            <Text fontSize="$3" color="$gray11">
              Member Since
            </Text>
            <Text fontSize="$4" fontWeight="500">
              {user.joinDate.toLocaleDateString()}
            </Text>
          </YStack>
        </YStack>
      </YStack>
    </Card>
  )
}