import axios from 'axios';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

interface DigitalScoreInput {
  name: string;
  address: string;
  website?: { url: string; exists: boolean };
  social?: { platforms: string[]; handles: Record<string, string> };
}

export const aiService = {
  async calculateDigitalAbsenceScore(input: DigitalScoreInput) {
    const prompt = `
      Analise se o estabelecimento "${input.name}" tem ausência de presença digital.
      
      Dados disponíveis:
      - Nome: ${input.name}
      - Endereço: ${input.address}
      - Website: ${input.website?.exists ? 'Sim: ' + input.website.url : 'Não encontrado'}
      - Redes sociais: ${input.social?.platforms?.length ? input.social.platforms.join(', ') : 'Não encontradas'}
      
      Retorne um score de 0 a 100, onde:
      - 0-30: Alta probabilidade de ausência digital
      - 31-60: Presença digital limitada
      - 61-100: Presença digital ativa
      
      Responda APENAS com o número do score.
    `;
    
    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.1
        },
        { headers: { 'Authorization': `Bearer ${OPENAI_API_KEY}` } }
      );
      
      return parseInt(response.data.choices[0].message.content.trim()) || 0;
    } catch {
      return this.calculateFallbackScore(input);
    }
  },
  
  async calculateFallbackScore(input: DigitalScoreInput) {
    let score = 0;
    
    if (!input.website?.exists) score += 40;
    if (!input.social?.platforms?.length) score += 30;
    if (input.social?.platforms?.length === 1) score += 10;
    if (input.social?.platforms?.length === 0) score += 20;
    
    return Math.min(score, 100);
  },
  
  async analyzeCompetitors(establishments: any[]) {
    return establishments.map(est => ({
      ...est,
      opportunity: est.aiScore < 40 ? 'ALTA' : est.aiScore < 70 ? 'MEDIA' : 'BAIXA'
    }));
  }
};