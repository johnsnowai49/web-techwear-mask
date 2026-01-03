
export interface Product {
  id: string;
  name: string;
  name_zh: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
}

export interface Ambassador {
  id: string;
  unit: string;
  name: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
