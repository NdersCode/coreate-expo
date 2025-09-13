import { YStack } from '@tamagui/core'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { Text } from '../ui/Text'

interface BoxFormProps {
  mode: 'create' | 'edit'
  initialData?: {
    title: string
    description: string
  }
  onSubmit: (data: { title: string; description: string }) => void
}

export function BoxForm({ mode, initialData, onSubmit }: BoxFormProps) {
  return (
    <YStack gap="$4" padding="$4">
      <Text fontSize="$6" fontWeight="bold">
        {mode === 'create' ? 'Create New Box' : 'Edit Box'}
      </Text>
      
      <Input 
        placeholder="Box Title" 
        defaultValue={initialData?.title}
      />
      <Input 
        placeholder="Description" 
        defaultValue={initialData?.description}
        multiline
        numberOfLines={3}
      />
      
      <Button onPress={() => onSubmit({ title: '', description: '' })}>
        {mode === 'create' ? 'Create Box' : 'Save Changes'}
      </Button>
    </YStack>
  )
}