import { openClawService, AdAgentGoal } from '../src/services/openClawService.ts';

// Mock de variáveis de ambiente para o script de teste
process.env.EXPO_PUBLIC_OPENCLAW_LOCAL_URL = 'http://localhost:11434';
process.env.EXPO_PUBLIC_OPENCLAW_MODEL = 'llama3';

async function testLocalAgent() {
  console.log('--- Testando Agente OpenClaw Local ---');
  
  const testGoal: AdAgentGoal = {
    niche: 'Pet Shop / Banho e Tosa',
    targetAudience: 'Donos de pets que amam mimos',
    benefit: 'Seu pet cheiroso e feliz por uma semana',
    objection: 'falta de tempo para levar ao pet shop'
  };

  try {
    const strategy = await openClawService.runAdStrategyAgent(testGoal);
    console.log('SUCESSO! Estratégia gerada pelo agente:', strategy);
  } catch (error) {
    console.error('FALHA no teste do agente:', error);
    console.log('\n[DICA] Certifique-se de que o Ollama esteja rodando em http://localhost:11434 e que o modelo "llama3" esteja baixado (ollama pull llama3).');
  }
}

testLocalAgent();
