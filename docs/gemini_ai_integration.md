# Gemini AI Integration Strategy

## AI-Powered Features

### 1. Content Refinement Pipeline
```
Rough Script → Gemini API → Refined Script → Save to Firebase
              ↓
         Check user quota → Deduct from monthly limit
```

### 2. Hashtag Research System  
```
User Topic → Gemini Research → Trending Hashtags → Save Collection
           ↓
    Check quota → Show upgrade if exceeded
```

## Gemini API Prompts

### Script Refinement
```typescript
const SCRIPT_REFINEMENT_PROMPT = `
You are a content creation assistant. Transform this rough script into a polished, engaging final version.

Rough Script: "{roughScript}"

Requirements:
- Keep the original meaning and key points
- Make it conversational and engaging
- Optimize for {platform} content (if specified)
- Maintain the creator's voice and style
- Ensure smooth flow and transitions
- Keep length appropriate for the content type

Return only the refined script text, no additional commentary.
`;
```

### Hashtag Research
```typescript
const HASHTAG_RESEARCH_PROMPT = `
Research trending and effective hashtags for the topic: "{topic}"

Provide hashtags in these categories:
1. High-volume primary hashtags (100K+ posts)
2. Medium-volume secondary hashtags (10K-100K posts)  
3. Niche-specific hashtags (1K-10K posts)
4. Long-tail hashtags for better reach

Return as JSON:
{
  "primary": ["#hashtag1", "#hashtag2"],
  "secondary": ["#hashtag3", "#hashtag4"], 
  "niche": ["#hashtag5", "#hashtag6"],
  "longTail": ["#hashtag7", "#hashtag8"]
}

Focus on hashtags that real content creators use successfully.
`;
```

### Bullet Point Generation
```typescript
const BULLET_POINTS_PROMPT = `
Convert this script into actionable bullet points for video creation:

Script: "{scriptText}"

Create 5-10 bullet points that:
- Capture key talking points
- Include timing suggestions
- Note important visual cues
- Highlight calls-to-action
- Mark transition moments

Format as checklist items the creator can follow during filming.
`;
```

### Caption Generation
```typescript
const CAPTION_GENERATION_PROMPT = `
Create platform-specific captions for this script:

Script: "{scriptText}"
Platform: {platform}

Platform Guidelines:
- Instagram: Engaging hook, 2-3 paragraphs, 5-10 relevant hashtags
- TikTok: Short, punchy, trending language, 3-5 hashtags
- YouTube: Detailed description, strong hook, 10-15 hashtags
- Twitter: Concise, thread-worthy, 2-3 hashtags

Return JSON:
{
  "caption": "Main caption text",
  "hashtags": ["#hashtag1", "#hashtag2"],
  "characterCount": 150
}
`;
```

## Quota Management System

### Quota Tracking
```typescript
interface AIQuotaUsage {
  userId: string;
  month: string; // YYYY-MM format
  scriptRefinements: number;
  hashtagQueries: number;
  bulletGeneration: number;
  captionGeneration: number;
  totalAPICallsUsed: number;
  resetDate: Date;
}
```

### Quota Validation
```typescript
const checkAIQuota = async (userId: string, action: AIAction) => {
  const user = await getUser(userId);
  const currentUsage = await getMonthlyUsage(userId);
  
  if (!user.isPremium) {
    const totalUsed = currentUsage.totalAPICallsUsed;
    if (totalUsed >= FREE_TIER_LIMIT) {
      throw new QuotaExceededError('Upgrade to Premium for unlimited AI features');
    }
  }
  
  return { canProceed: true, remaining: FREE_TIER_LIMIT - totalUsed };
};
```

## API Integration Service

### Core Service
```typescript
class GeminiAIService {
  private apiKey: string;
  private baseUrl: string;
  
  async refineScript(userId: string, roughScript: string): Promise<string> {
    // Check quota first
    await checkAIQuota(userId, 'script_refinement');
    
    const prompt = SCRIPT_REFINEMENT_PROMPT.replace('{roughScript}', roughScript);
    
    try {
      const response = await fetch(`${this.baseUrl}/generate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt,
          maxTokens: 1000,
          temperature: 0.7
        })
      });
      
      const result = await response.json();
      
      // Track usage
      await incrementQuotaUsage(userId, 'script_refinement');
      
      return result.text;
    } catch (error) {
      throw new AIServiceError('Failed to refine script');
    }
  }
  
  async researchHashtags(userId: string, topic: string): Promise<HashtagResults> {
    await checkAIQuota(userId, 'hashtag_research');
    
    const prompt = HASHTAG_RESEARCH_PROMPT.replace('{topic}', topic);
    
    // Similar API call structure
    // Track usage and return results
  }
}
```

### Error Handling
```typescript
class AIServiceError extends Error {
  constructor(message: string, public quotaExceeded = false) {
    super(message);
  }
}

const handleAIError = (error: AIServiceError) => {
  if (error.quotaExceeded) {
    showUpgradePrompt();
  } else {
    showToast('AI service temporarily unavailable');
  }
};
```

## Cost Optimization

### Request Batching
```typescript
// Batch multiple related requests
const batchAIOperations = async (operations: AIOperation[]) => {
  // Combine similar requests to reduce API calls
  // Process in sequence to avoid rate limits
  // Cache results for immediate reuse
};
```

### Response Caching
```typescript
// Cache AI responses in MMKV for instant reuse
const cacheKey = `ai_${operationType}_${contentHash}`;
const cachedResult = storage.getString(cacheKey);

if (cachedResult && !isStale(cachedResult)) {
  return JSON.parse(cachedResult);
}
```

### Smart Prompting
- Use specific, well-tested prompts to get better first-try results
- Include context about content type and platform in prompts
- Request structured JSON responses to avoid parsing issues
- Set appropriate token limits to control costs

## User Experience

### Loading States
```typescript
const useAIRefinement = () => {
  const [isRefining, setIsRefining] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const refineScript = async (script: string) => {
    setIsRefining(true);
    setProgress(25); // Starting API call
    
    try {
      const result = await geminiService.refineScript(script);
      setProgress(100); // Complete
      return result;
    } finally {
      setIsRefining(false);
    }
  };
};
```

### Quota Display
```typescript
const QuotaIndicator = () => {
  const { quota, used } = useQuota();
  const remaining = quota - used;
  
  return (
    <View>
      <Text>AI Conversions: {remaining}/{quota}</Text>
      <ProgressBar value={used / quota} />
      {remaining <= 2 && <UpgradePrompt />}
    </View>
  );
};
```

## Premium Upgrade Integration

### Upgrade Triggers
- Show upgrade prompt when quota reaches 80%
- Block AI features when quota exceeded
- Highlight unlimited access in premium features
- Track which AI features users try to use when blocked

### Seamless Premium Experience
- Remove all quota checks for premium users
- Show "Unlimited" instead of quota counters
- Enable batch operations and advanced AI features
- Priority processing for premium requests

This AI integration strategy ensures cost-effective operations while providing premium users with unlimited creative assistance.