import { YStack, XStack } from '@tamagui/core'
import { Text } from '../../ui/Text'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'

interface SubscriptionCardProps {
  isPro: boolean
  expiryDate?: Date
  onUpgrade: () => void
  onManage: () => void
}

export function SubscriptionCard({ isPro, expiryDate, onUpgrade, onManage }: SubscriptionCardProps) {
  return (
    <Card padding="$4" backgroundColor={isPro ? '$blue2' : '$gray2'}>
      <YStack gap="$4">
        <XStack justifyContent="space-between" alignItems="center">
          <YStack gap="$1">
            <Text fontSize="$5" fontWeight="bold">
              {isPro ? 'Pro Plan' : 'Free Plan'}
            </Text>
            <Text fontSize="$3" color="$gray11">
              {isPro ? 'All features unlocked' : 'Limited features'}
            </Text>
          </YStack>
          
          <YStack alignItems="flex-end" gap="$1">
            <Text 
              fontSize="$2" 
              fontWeight="bold" 
              color={isPro ? '$blue11' : '$gray11'}
              backgroundColor={isPro ? '$blue4' : '$gray4'}
              paddingHorizontal="$2"
              paddingVertical="$1"
              borderRadius="$2"
            >
              {isPro ? 'ACTIVE' : 'FREE'}
            </Text>
          </YStack>
        </XStack>
        
        {isPro && expiryDate && (
          <Text fontSize="$3" color="$gray11">
            Expires: {expiryDate.toLocaleDateString()}
          </Text>
        )}
        
        <XStack gap="$3">
          {isPro ? (
            <Button flex={1} onPress={onManage}>
              Manage Subscription
            </Button>
          ) : (
            <>
              <Button flex={1} onPress={onUpgrade} backgroundColor="$blue10">
                Upgrade to Pro
              </Button>
              <Button flex={1} variant="outlined" onPress={onManage}>
                Learn More
              </Button>
            </>
          )}
        </XStack>
        
        {!isPro && (
          <YStack gap="$2">
            <Text fontSize="$3" fontWeight="500">
              Pro Features:
            </Text>
            <YStack gap="$1">
              <Text fontSize="$2" color="$gray11">• Unlimited content boxes</Text>
              <Text fontSize="$2" color="$gray11">• Advanced analytics</Text>
              <Text fontSize="$2" color="$gray11">• Priority support</Text>
              <Text fontSize="$2" color="$gray11">• Export capabilities</Text>
            </YStack>
          </YStack>
        )}
      </YStack>
    </Card>
  )
}