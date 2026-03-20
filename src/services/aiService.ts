import axios from 'axios';

const GROK_API_KEY = process.env.EXPO_PUBLIC_GROK_API_KEY || '';

export interface PostOption {
  id: string;
  imageUri: string;
  caption: string;
  prompt: string;
  aspectRatio: '9:16' | '1:1' | '4:5';
  type: 'image' | 'video-15s' | 'video-30s';
  engine: 'google' | 'grok' | 'chatgpt';
}

export interface PostContent {
  productName: string;
  options: PostOption[];
  hashtags: string[];
  suggestedMusic: string;
  description: string;
}

class AIService {
  /**
   * Constrói o prompt de imagem/vídeo seguindo a nova estratégia comercial.
   */
  private buildStrategicPrompt(ia: string, type: string, params: any): string {
    const { produto, beneficio, objecao, publico, contexto, tom } = params;
    
    if (type === 'image') {
      const prefixes: any = {
        google: '[Imagen / Google] Crie uma imagem estática fotorrealista, iluminação cinematográfica, câmera Sony A7 f/1.8, resolução 4K',
        grok: '[Aurora / Grok] Crie uma imagem estática hiper-realista, saturação vibrante, composição clean, proporção vertical 9:16',
        chatgpt: '[DALL·E / ChatGPT] Crie uma imagem estática ultra-realista, estúdio com luz natural, aspect ratio 9:16, estilo editorial comercial'
      };

      return `${prefixes[ia] || prefixes.google} para anúncio em Instagram.

CENA: ${contexto}, com pessoa do público "${publico}" em expressão de satisfação e confiança.

PRODUTO EM DESTAQUE: "${produto}" visível e reconhecível na cena — posicionado em primeiro plano ou segurado pelo modelo.

TEXTO SOBREPOSTO (renderize na imagem):
— Headline: "${beneficio}"
— Sub: "Sem ${objecao}"
— CTA: "Acesse agora" (botão em destaque)

ESTILO: tom ${tom}, cores quentes e vibrantes que transmitam resultado. Sem texto fora do especificado. Composição centrada, espaço no topo para caption.`;
    }

    // Vídeos (15s ou 30s)
    const duration = type === 'video-15s' ? '15 segundos' : '30 segundos';
    const engineName = ia === 'google' ? '[Veo 2 / Google]' : ia === 'grok' ? '[Grok Video / xAI]' : '[Sora / ChatGPT]';

    if (type === 'video-15s') {
      return `${engineName} Gere um vídeo vertical 9:16 de 15 segundos para Instagram, estilo anúncio de alta conversão, público: "${publico}", tom: ${tom}.

CENA 1 (0-3s): GANCHO — close no rosto do modelo com expressão de problema/dor relacionada a "${objecao}". Câmera aproxima lentamente. Sem áudio visual.
CENA 2 (3-8s): SOLUÇÃO — produto "${produto}" aparece em destaque com efeito de luz suave. Modelo experimenta/usa o produto. Expressão muda para alívio e satisfação.
CENA 3 (8-13s): BENEFÍCIO — texto animado: "${beneficio}". Imagem de resultado claro. Modelo sorri olhando para câmera.
CENA 4 (13-15s): CTA — tela com chamada "Acesse agora" + logo/nome do produto. Música sobe levemente.

DIRETRIZES TÉCNICAS:
— Resolução: 1080x1920px, 15fps suave
— Movimentos de câmera: lentos e cinematográficos
— Transições: cortes diretos ou fade rápido (0.3s)
— Contexto de cena: ${contexto}`;
    }

    return `${engineName} Gere um vídeo vertical 9:16 de 30 segundos para Instagram, estilo anúncio de alta conversão, público: "${publico}", tom: ${tom}.

CENA 1 (0-4s): GANCHO FORTE — situação do cotidiano mostrando o problema causado por "${objecao}". Câmera dinâmica, corte rápido.
CENA 2 (4-10s): APRESENTAÇÃO — narrador apresenta "${produto}" com close no produto. Benefício visual imediato.
CENA 3 (10-18s): PROVA SOCIAL — depoimento rápido. Texto: "Mesmo sem ${objecao}".
CENA 4 (18-25s): DEMONSTRAÇÃO — produto em uso, benefício "${beneficio}" se materializando visualmente.
CENA 5 (25-30s): CTA URGENTE — tom ${tom}. "Clique agora", countdown ou oferta limitada. Logo + produto em destaque final.

DIRETRIZES TÉCNICAS:
— Resolução: 1080x1920px, 30fps suave
— Contexto de cena: ${contexto}`;
  }

  /**
   * Chamada API xAI (Grok)
   */
  private async generateWithGrok(prompt: string): Promise<string> {
    if (!GROK_API_KEY) {
      return 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=800'; // Mock Pet Shop
    }

    try {
      const response = await axios.post('https://api.x.ai/v1/images/generations', {
        model: 'grok-2-image-1212',
        prompt: prompt,
        n: 1,
        // size removido por não ser suportado (erro 400)
      }, {
        headers: {
          'Authorization': `Bearer ${GROK_API_KEY}`,
          'Content-Type': 'application/json'
        }
      });
      return response.data.data[0].url;
    } catch (error: any) {
      console.error('Erro Grok:', error.response?.data || error.message);
      return 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=800';
    }
  }

  /**
   * Fluxo principal de análise e geração
   */
  async analyzeProductImage(sourceImageUri: string, customParams?: any): Promise<PostContent> {
    const productName = customParams?.produto || 'Seu Produto';
    console.log(`Iniciando estratégia de vendas para ${productName} via Social Ads AI...`);
    
    const params = {
      produto: productName,
      beneficio: customParams?.beneficio || 'Resultado profissional garantido',
      objecao: customParams?.objecao || 'falta de tempo',
      publico: customParams?.publico || 'clientes exigentes',
      contexto: customParams?.contexto || 'ambiente moderno e clean',
      tom: customParams?.tom || 'urgente e direto'
    };

    // Gerar a imagem principal com Grok
    const grokImagePrompt = this.buildStrategicPrompt('grok', 'image', params);
    const generatedImageUri = await this.generateWithGrok(grokImagePrompt);

    return {
      productName,
      options: [
        {
          id: 'opt-image',
          imageUri: generatedImageUri, 
          caption: `Confira a novidade: ${productName}. ${params.beneficio}! ✨ 🚀`,
          prompt: grokImagePrompt,
          aspectRatio: '9:16',
          type: 'image',
          engine: 'grok'
        },
        {
          id: 'opt-video-15s',
          imageUri: generatedImageUri, 
          caption: `O que você precisava: ${productName}. Sem ${params.objecao}, só resultados. 💎`,
          prompt: this.buildStrategicPrompt('google', 'video-15s', params),
          aspectRatio: '9:16',
          type: 'video-15s',
          engine: 'google'
        },
        {
          id: 'opt-video-30s',
          imageUri: generatedImageUri, 
          caption: `A solução definitiva para ${params.publico}. Descubra os benefícios de ${productName}. 🌟`,
          prompt: this.buildStrategicPrompt('chatgpt', 'video-30s', params),
          aspectRatio: '9:16',
          type: 'video-30s',
          engine: 'chatgpt'
        }
      ],
      hashtags: ['socialads', 'inovacao', 'marketing', 'negocios', productName.toLowerCase().replace(/\s/g, '')],
      suggestedMusic: 'Corporate Uplifting / Modern Beats',
      description: `Anúncio estratégico para ${productName} focado em converter ${params.publico}.`
    };
  }

  async generateVoiceover(text: string): Promise<string | null> {
    return null;
  }
}

export const aiService = new AIService();
