import { useEffect, useState } from 'react';

export interface DetectedPlatform {
  id: string;
  name: string;
  confidence: number;
  indicators: string[];
}

export function usePlatformDetection() {
  const [detectedPlatform, setDetectedPlatform] = useState<DetectedPlatform | null>(null);

  useEffect(() => {
    const detectPlatform = () => {
      const indicators: { [key: string]: { score: number; indicators: string[] } } = {
        openai: { score: 0, indicators: [] },
        anthropic: { score: 0, indicators: [] },
        google: { score: 0, indicators: [] },
        microsoft: { score: 0, indicators: [] },
        meta: { score: 0, indicators: [] },
        custom: { score: 0, indicators: [] },
      };

      // Detectar por User-Agent
      const ua = navigator.userAgent.toLowerCase();

      if (ua.includes('gpt') || ua.includes('openai')) {
        indicators.openai.score += 30;
        indicators.openai.indicators.push('User-Agent: OpenAI detected');
      }

      if (ua.includes('claude') || ua.includes('anthropic')) {
        indicators.anthropic.score += 30;
        indicators.anthropic.indicators.push('User-Agent: Anthropic detected');
      }

      if (ua.includes('gemini') || ua.includes('google')) {
        indicators.google.score += 30;
        indicators.google.indicators.push('User-Agent: Google detected');
      }

      if (ua.includes('copilot') || ua.includes('microsoft')) {
        indicators.microsoft.score += 30;
        indicators.microsoft.indicators.push('User-Agent: Microsoft detected');
      }

      if (ua.includes('llama') || ua.includes('meta')) {
        indicators.meta.score += 30;
        indicators.meta.indicators.push('User-Agent: Meta detected');
      }

      // Detectar por propiedades globales
      if ((window as any).openai) {
        indicators.openai.score += 25;
        indicators.openai.indicators.push('Global: openai object detected');
      }

      if ((window as any).anthropic) {
        indicators.anthropic.score += 25;
        indicators.anthropic.indicators.push('Global: anthropic object detected');
      }

      if ((window as any).google?.ai) {
        indicators.google.score += 25;
        indicators.google.indicators.push('Global: google.ai object detected');
      }

      if ((window as any).microsoft?.copilot) {
        indicators.microsoft.score += 25;
        indicators.microsoft.indicators.push('Global: microsoft.copilot object detected');
      }

      if ((window as any).meta?.llama) {
        indicators.meta.score += 25;
        indicators.meta.indicators.push('Global: meta.llama object detected');
      }

      // Detectar por headers (si está disponible)
      const headers = (window as any).__headers || {};
      if (headers['x-openai-model']) {
        indicators.openai.score += 20;
        indicators.openai.indicators.push(`Header: OpenAI model ${headers['x-openai-model']}`);
      }

      if (headers['x-anthropic-model']) {
        indicators.anthropic.score += 20;
        indicators.anthropic.indicators.push(`Header: Anthropic model ${headers['x-anthropic-model']}`);
      }

      if (headers['x-google-model']) {
        indicators.google.score += 20;
        indicators.google.indicators.push(`Header: Google model ${headers['x-google-model']}`);
      }

      // Detectar por localStorage/sessionStorage
      const localPlatform = localStorage.getItem('triade_platform');
      if (localPlatform) {
        indicators[localPlatform].score += 50;
        indicators[localPlatform].indicators.push('Storage: Platform previously set');
      }

      // Encontrar la plataforma con mayor puntuación
      let maxScore = 0;
      let detectedId = 'custom';

      Object.entries(indicators).forEach(([id, data]) => {
        if (data.score > maxScore) {
          maxScore = data.score;
          detectedId = id;
        }
      });

      // Si no hay detección clara, usar custom
      const confidence = Math.min(maxScore / 100, 1);

      const detected: DetectedPlatform = {
        id: detectedId,
        name: {
          openai: 'OpenAI GPT-4/4o',
          anthropic: 'Anthropic Claude',
          google: 'Google Gemini',
          microsoft: 'Microsoft Copilot',
          meta: 'Meta Llama',
          custom: 'Custom LLM',
        }[detectedId] || 'Custom LLM',
        confidence,
        indicators: indicators[detectedId].indicators,
      };

      setDetectedPlatform(detected);
    };

    detectPlatform();
  }, []);

  return detectedPlatform;
}

export function usePlatformFromURL() {
  const [platformFromURL, setPlatformFromURL] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const platform = params.get('platform');
    if (platform) {
      setPlatformFromURL(platform);
      localStorage.setItem('triade_platform', platform);
    }
  }, []);

  return platformFromURL;
}
