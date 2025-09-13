import { GeminiService } from './gemini'

export interface ContentTemplate {
  id: string
  name: string
  description: string
  prompts: {
    idea: string
    script: string
    improvement: string
  }
}

export interface GenerationContext {
  targetAudience?: string
  platform?: 'youtube' | 'tiktok' | 'instagram' | 'twitter' | 'linkedin'
  tone?: 'casual' | 'professional' | 'educational' | 'entertaining'
  duration?: 'short' | 'medium' | 'long' // <60s, 1-5min, >5min
}

export class ContentGenerationService {
  // Predefined content templates
  private static templates: ContentTemplate[] = [
    {
      id: 'educational',
      name: 'Educational Content',
      description: 'Teach something valuable to your audience',
      prompts: {
        idea: 'Generate an educational content idea about {topic} that provides genuine value and actionable insights.',
        script: 'Create an educational script about {topic} that breaks down complex concepts into easy-to-understand steps.',
        improvement: 'Enhance this educational content to be more engaging while maintaining its informative value.'
      }
    },
    {
      id: 'entertainment',
      name: 'Entertainment Content',
      description: 'Create engaging, fun content',
      prompts: {
        idea: 'Generate an entertaining content idea about {topic} that will captivate and engage the audience.',
        script: 'Write an entertaining script about {topic} with hooks, humor, and engaging storytelling.',
        improvement: 'Make this content more entertaining and engaging while keeping the core message intact.'
      }
    },
    {
      id: 'storytelling',
      name: 'Storytelling Content',
      description: 'Share compelling stories and experiences',
      prompts: {
        idea: 'Create a storytelling content idea about {topic} that connects emotionally with the audience.',
        script: 'Write a compelling story script about {topic} with a clear narrative arc and emotional resonance.',
        improvement: 'Enhance the storytelling elements in this content to make it more compelling and emotionally engaging.'
      }
    }
  ]

  static async generateIdea(
    topic: string,
    context: GenerationContext = {},
    templateId?: string
  ): Promise<string> {
    const template = templateId 
      ? this.templates.find(t => t.id === templateId)
      : this.templates[0] // Default to educational

    const basePrompt = template?.prompts.idea.replace('{topic}', topic) || 
      `Generate a creative content idea about ${topic}.`

    const contextualPrompt = this.addContextToPrompt(basePrompt, context)

    const response = await GeminiService.generateContent({
      prompt: contextualPrompt,
      temperature: 0.9
    })

    return response.content
  }

  static async generateScript(
    idea: string,
    context: GenerationContext = {},
    templateId?: string
  ): Promise<string> {
    const template = templateId 
      ? this.templates.find(t => t.id === templateId)
      : this.templates[0]

    let basePrompt = template?.prompts.script || 
      'Create a script based on this idea:'

    basePrompt = `${basePrompt}\n\nIdea: ${idea}`

    const contextualPrompt = this.addContextToPrompt(basePrompt, context)

    const response = await GeminiService.generateContent({
      prompt: contextualPrompt,
      temperature: 0.8
    })

    return response.content
  }

  static async improveContent(
    content: string,
    context: GenerationContext = {},
    templateId?: string
  ): Promise<string> {
    const template = templateId 
      ? this.templates.find(t => t.id === templateId)
      : this.templates[0]

    let basePrompt = template?.prompts.improvement || 
      'Improve this content:'

    basePrompt = `${basePrompt}\n\nContent: ${content}`

    const contextualPrompt = this.addContextToPrompt(basePrompt, context)

    const response = await GeminiService.generateContent({
      prompt: contextualPrompt,
      temperature: 0.7
    })

    return response.content
  }

  static async generateHooks(
    topic: string,
    count: number = 5
  ): Promise<string[]> {
    const prompt = `Generate ${count} compelling hooks for content about "${topic}". 

Requirements:
- Each hook should grab attention immediately
- Vary the hook types (question, statement, statistic, story, etc.)
- Keep each hook under 10 words
- Make them platform-appropriate for social media

Return as a numbered list.`

    const response = await GeminiService.generateContent({
      prompt,
      temperature: 0.9
    })

    return response.content
      .split('\n')
      .filter(line => line.match(/^\d+\./))
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
  }

  static async generateTitles(
    content: string,
    count: number = 10
  ): Promise<string[]> {
    const prompt = `Generate ${count} catchy titles for this content:

${content}

Requirements:
- Attention-grabbing and clickable
- SEO-friendly
- Vary in style and approach
- Under 60 characters each
- Include emotional triggers where appropriate

Return as a numbered list.`

    const response = await GeminiService.generateContent({
      prompt,
      temperature: 0.8
    })

    return response.content
      .split('\n')
      .filter(line => line.match(/^\d+\./))
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
  }

  static async generateHashtags(
    content: string,
    platform: string = 'instagram',
    count: number = 20
  ): Promise<string[]> {
    const prompt = `Generate ${count} relevant hashtags for this ${platform} content:

${content}

Requirements:
- Mix of popular and niche hashtags
- Relevant to the content topic
- Platform-appropriate for ${platform}
- Include both broad and specific tags
- No spaces, proper hashtag format

Return as a comma-separated list.`

    const response = await GeminiService.generateContent({
      prompt,
      temperature: 0.6
    })

    return response.content
      .split(',')
      .map(tag => tag.trim().replace(/^#/, ''))
      .filter(tag => tag.length > 0)
      .map(tag => `#${tag}`)
  }

  private static addContextToPrompt(
    basePrompt: string,
    context: GenerationContext
  ): string {
    let contextualPrompt = basePrompt

    if (context.targetAudience) {
      contextualPrompt += `\n\nTarget Audience: ${context.targetAudience}`
    }

    if (context.platform) {
      contextualPrompt += `\n\nPlatform: ${context.platform}`
      contextualPrompt += this.getPlatformSpecificGuidelines(context.platform)
    }

    if (context.tone) {
      contextualPrompt += `\n\nTone: ${context.tone}`
    }

    if (context.duration) {
      const durationGuidelines = {
        short: 'Keep it concise for under 60 seconds of content',
        medium: 'Structure for 1-5 minutes of engaging content',
        long: 'Create detailed, in-depth content for longer format'
      }
      contextualPrompt += `\n\nDuration: ${durationGuidelines[context.duration]}`
    }

    return contextualPrompt
  }

  private static getPlatformSpecificGuidelines(platform: string): string {
    const guidelines = {
      youtube: '\n- Optimize for watch time and engagement\n- Include clear call-to-action\n- Structure with intro, main content, and conclusion',
      tiktok: '\n- Hook viewers in first 3 seconds\n- Keep it fast-paced and trending\n- Use popular sounds and effects when possible',
      instagram: '\n- Visual-first approach\n- Story-driven content\n- Use relevant hashtags',
      twitter: '\n- Concise and punchy\n- Thread-worthy if longer\n- Trending topic awareness',
      linkedin: '\n- Professional and value-driven\n- Industry insights\n- Business networking appropriate'
    }

    return guidelines[platform as keyof typeof guidelines] || ''
  }

  static getAvailableTemplates(): ContentTemplate[] {
    return this.templates
  }

  static getTemplate(id: string): ContentTemplate | undefined {
    return this.templates.find(t => t.id === id)
  }
}