import { Claw } from '@panda-ai/claw-sdk';

const GATEWAY_URL = process.env.EXPO_PUBLIC_OPENCLAW_LOCAL_URL || 'http://localhost:11434';
const DEFAULT_MODEL = process.env.EXPO_PUBLIC_OPENCLAW_MODEL || 'llama3';

export interface AdAgentGoal {
  niche: string;
  targetAudience: string;
  benefit: string;
  objection: string;
}

class OpenClawService {
  private claw: Claw;

  constructor() {
    this.claw = new Claw({
      gatewayUrl: GATEWAY_URL,
      token: 'local', // Ollama/Local OpenClaw usually doesn't need a token or uses a dummy one
      defaultModel: DEFAULT_MODEL,
      runtime: 'openclaw'
    });
  }

  /**
   * Executa um agente autônomo local para planejar a estratégia de anúncio.
   */
  async runAdStrategyAgent(goal: AdAgentGoal) {
    console.log(`[OpenClaw Local] Iniciando agente de estratégia para: ${goal.niche}`);
    
    try {
      // Criando ou obtendo um agente específico para esta tarefa
      const strategist = this.claw.agent({
        name: `strategist-${Date.now()}`,
        model: DEFAULT_MODEL,
        systemPrompt: `Você é um especialista em Marketing Digital e Estratégia de Vendas. 
        Seu objetivo é criar um plano de anúncio para o nicho "${goal.niche}".
        Público-alvo: ${goal.targetAudience}
        Benefício principal: ${goal.benefit}
        Objeção comum: ${goal.objection}
        
        Retorne um JSON com:
        - "hook": Um gancho irresistível.
        - "storyboard": 3 cenas rápidas.
        - "cta": Chamada para ação poderosa.`
      });

      // Executando uma interação de uma única vez
      const response = await strategist.run('Gere a estratégia agora.');

      console.log('[OpenClaw Local] Resposta do Agente:', response);
      return response;
    } catch (error) {
      console.error('[OpenClaw Local] Erro ao executar agente:', error);
      throw error;
    }
  }
}

export const openClawService = new OpenClawService();
