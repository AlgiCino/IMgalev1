import { aiConfig } from '../config/ai';

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatRequest {
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  max_tokens?: number;
}

interface ChatResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: {
    index: number;
    message: ChatMessage;
    finish_reason: string;
  }[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

class OpenRouterService {
  private apiKey: string;
  private baseUrl: string;
  private defaultModel: string;

  constructor() {
    this.apiKey = process.env.OPENROUTER_API_KEY || '';
    this.baseUrl = 'https://openrouter.ai/api/v1';
    this.defaultModel = aiConfig.defaultModel;
  }

  async chat(messages: ChatMessage[], model?: string, options?: { temperature?: number; maxTokens?: number }): Promise<string> {
    try {
      const requestBody: ChatRequest = {
        model: model || this.defaultModel,
        messages: messages,
        temperature: options?.temperature || aiConfig.temperature,
        max_tokens: options?.maxTokens || aiConfig.maxTokens
      };

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': aiConfig.siteURL,
          'X-Title': aiConfig.siteName
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`OpenRouter API error: ${response.status} ${response.statusText}`);
      }

      const data: ChatResponse = await response.json();
      
      if (data.choices && data.choices.length > 0) {
        return data.choices[0].message.content.trim();
      }

      throw new Error('No response from OpenRouter API');
    } catch (error) {
      console.error('OpenRouterService chat error:', error);
      throw error;
    }
  }

  async analyzeProject(projectData: any, model?: string): Promise<string> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are an expert project analyzer. Analyze the provided project structure and provide insights.'
      },
      {
        role: 'user',
        content: `Please analyze this project:\n\n${JSON.stringify(projectData, null, 2)}`
      }
    ];

    return await this.chat(messages, model);
  }

  async generateContent(prompt: string, model?: string): Promise<string> {
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: 'You are a helpful AI assistant.'
      },
      {
        role: 'user',
        content: prompt
      }
    ];

    return await this.chat(messages, model);
  }

  async getAvailableModels(): Promise<any[]> {
    try {
      const response = await fetch(`${this.baseUrl}/models`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch models: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error fetching models:', error);
      return [];
    }
  }

  setApiKey(apiKey: string): void {
    this.apiKey = apiKey;
  }

  setDefaultModel(model: string): void {
    this.defaultModel = model;
  }
}

// تصدير نسخة واحدة من الخدمة
const openRouterService = new OpenRouterService();
export default openRouterService;

// تصدير الكلاس للاستخدام المباشر إذا لزم الأمر
export { OpenRouterService };

// تصدير الأنواع
export type { ChatMessage, ChatRequest, ChatResponse };
