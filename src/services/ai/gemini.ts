// AI service for content generation using Google Gemini
export interface GeminiConfig {
  apiKey: string
  model?: string
}

export interface ContentGenerationRequest {
  prompt: string
  context?: string
  maxTokens?: number
  temperature?: number
}

export interface ContentGenerationResponse {
  content: string
  usage?: {
    inputTokens: number
    outputTokens: number
  }
}

export class GeminiService {
  private static apiKey: string | null = null
  private static baseUrl = 'https://generativelanguage.googleapis.com/v1beta'
  private static defaultModel = 'gemini-1.5-flash'

  static configure(config: GeminiConfig) {
    this.apiKey = config.apiKey
  }

  private static async makeRequest(
    endpoint: string,
    body: any
  ): Promise<Response> {
    if (!this.apiKey) {
      throw new Error('Gemini API key not configured')
    }

    const response = await fetch(
      `${this.baseUrl}/${endpoint}?key=${this.apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      }
    )

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Gemini API error: ${error}`)
    }

    return response
  }

  static async generateContent(
    request: ContentGenerationRequest
  ): Promise<ContentGenerationResponse> {
    const { prompt, context, temperature = 0.7 } = request

    const fullPrompt = context 
      ? `Context: ${context}\n\nTask: ${prompt}`
      : prompt

    const response = await this.makeRequest(
      `models/${this.defaultModel}:generateContent`,
      {
        contents: [{
          parts: [{
            text: fullPrompt
          }]
        }],
        generationConfig: {
          temperature,
          maxOutputTokens: request.maxTokens || 1000,
        }
      }
    )

    const data = await response.json()
    
    if (!data.candidates?.[0]?.content?.parts?.[0]?.text) {
      throw new Error('Invalid response from Gemini API')
    }

    return {
      content: data.candidates[0].content.parts[0].text,
      usage: data.usageMetadata ? {
        inputTokens: data.usageMetadata.promptTokenCount,
        outputTokens: data.usageMetadata.candidatesTokenCount
      } : undefined
    }
  }

  // Content-specific methods
  static async refineScript(
    roughScript: string,
    targetAudience?: string
  ): Promise<string> {
    const prompt = `Please refine this rough script for better flow, clarity, and engagement${targetAudience ? ` for ${targetAudience}` : ''}:

${roughScript}

Make it:
- More engaging and conversational
- Well-structured with smooth transitions
- Appropriate for the target audience
- Clear and concise
- Ready for video/audio production

Return only the refined script, no additional commentary.`

    const response = await this.generateContent({ 
      prompt,
      temperature: 0.8 
    })
    
    return response.content
  }

  static async generateBulletPoints(content: string): Promise<string[]> {
    const prompt = `Convert this content into clear, actionable bullet points:

${content}

Requirements:
- Each bullet point should be concise and actionable
- Use active language
- Maintain the key information
- Maximum 8 bullet points
- Return as a simple list, one per line, starting with "•"`

    const response = await this.generateContent({ 
      prompt,
      temperature: 0.5 
    })
    
    return response.content
      .split('\n')
      .filter(line => line.trim().startsWith('•'))
      .map(line => line.replace('• ', '').trim())
  }

  static async generateCaptions(
    script: string,
    segments: number = 5
  ): Promise<string[]> {
    const prompt = `Break this script into ${segments} engaging social media captions/segments:

${script}

Requirements:
- Each segment should be 1-2 sentences
- Hook the audience from the start
- Maintain narrative flow between segments
- Suitable for video captions/subtitles
- Engaging and conversational tone

Return as numbered segments.`

    const response = await this.generateContent({ 
      prompt,
      temperature: 0.7 
    })
    
    return response.content
      .split('\n')
      .filter(line => line.match(/^\d+\./))
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
  }

  static async improveIdea(idea: string): Promise<string> {
    const prompt = `Expand and improve this content idea:

"${idea}"

Make it:
- More specific and actionable
- Include potential angles or approaches
- Suggest key points to cover
- Add engagement hooks
- Keep it concise but comprehensive

Return the improved idea as a well-structured paragraph.`

    const response = await this.generateContent({ 
      prompt,
      temperature: 0.8 
    })
    
    return response.content
  }
}