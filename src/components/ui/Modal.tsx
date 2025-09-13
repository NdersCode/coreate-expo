import { YStack, XStack, Text } from '@tamagui/core'
import { Button } from './Button'
import { Sheet } from '@tamagui/sheet'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  return (
    <Sheet modal open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Sheet.Overlay />
      <Sheet.Handle />
      <Sheet.Frame padding="$4" gap="$4">
        {title && (
          <XStack justifyContent="space-between" alignItems="center">
            <Text fontSize="$6" fontWeight="bold">
              {title}
            </Text>
            <Button size="sm" onPress={onClose}>
              Close
            </Button>
          </XStack>
        )}
        <YStack gap="$4">
          {children}
        </YStack>
      </Sheet.Frame>
    </Sheet>
  )
}