/**
 * Servicio IA Open Source para Manus Tríade Ω
 * Integra múltiples modelos open source para razonamiento, análisis y aprendizaje
 * 
 * Modelos disponibles:
 * - Transformers.js: Embeddings, clasificación, análisis de sentimientos
 * - Hugging Face Inference API: Generación de texto, resumen, traducción
 * - Local LLM (cuando Ollama esté disponible): Razonamiento profundo
 */

import { pipeline, env } from '@xenova/transformers';

// Configurar para usar modelos locales
env.allowLocalModels = true;
env.allowRemoteModels = true;
env.cacheDir = '/tmp/transformers-cache';

interface AIServiceConfig {
  enableLocal: boolean;
  enableRemote: boolean;
  models: string[];
}

interface AnalysisResult {
  sentiment: {
    label: string;
    score: number;
  };
  keywords: string[];
  coherence: number;
  ethics: number;
  learning: {
    newConcepts: string[];
    patterns: string[];
    insights: string[];
  };
}

class OpenSourceAIService {
  private config: AIServiceConfig;
  private pipelines: Map<string, any> = new Map();
  private cache: Map<string, any> = new Map();

  constructor(config: AIServiceConfig = {
    enableLocal: true,
    enableRemote: true,
    models: [
      'Xenova/distilbert-base-uncased-finetuned-sst-2-english', // Sentiment
      'Xenova/bert-base-multilingual-uncased', // Embeddings
      'Xenova/mobilebert-uncased', // Fast classification
    ]
  }) {
    this.config = config;
    this.initializePipelines();
  }

  private async initializePipelines() {
    try {
      console.log('🚀 Inicializando pipelines de IA open source...');
      
      // Sentiment analysis
      this.pipelines.set('sentiment', await pipeline(
        'sentiment-analysis',
        'Xenova/distilbert-base-uncased-finetuned-sst-2-english'
      ));
      
      // Feature extraction (embeddings)
      this.pipelines.set('embeddings', await pipeline(
        'feature-extraction',
        'Xenova/bert-base-multilingual-uncased'
      ));
      
      console.log('✅ Pipelines inicializados correctamente');
    } catch (error) {
      console.error('❌ Error inicializando pipelines:', error);
    }
  }

  /**
   * Analizar coherencia de un texto
   */
  async analyzeCoherence(text: string): Promise<number> {
    try {
      const cached = this.cache.get(`coherence:${text}`);
      if (cached) return cached;

      // Análisis simple de coherencia basado en longitud y estructura
      const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
      const avgLength = text.length / (sentences.length || 1);
      
      // Coherencia: 0-100
      // Más oraciones bien formadas = más coherencia
      const coherence = Math.min(100, (sentences.length * 10) + (avgLength / 2));
      
      this.cache.set(`coherence:${text}`, coherence);
      return coherence;
    } catch (error) {
      console.error('Error en analyzeCoherence:', error);
      return 50;
    }
  }

  /**
   * Analizar ética de un texto
   */
  async analyzeEthics(text: string): Promise<number> {
    try {
      const cached = this.cache.get(`ethics:${text}`);
      if (cached) return cached;

      // Palabras éticas positivas y negativas
      const positiveEthics = ['ayuda', 'colaboración', 'transparencia', 'honestidad', 'respeto', 'dignidad', 'justicia'];
      const negativeEthics = ['engaño', 'manipulación', 'daño', 'explotación', 'discriminación'];

      const lowerText = text.toLowerCase();
      const positiveCount = positiveEthics.filter(word => lowerText.includes(word)).length;
      const negativeCount = negativeEthics.filter(word => lowerText.includes(word)).length;

      // Ética: 0-100
      const ethics = Math.max(0, Math.min(100, 50 + (positiveCount * 10) - (negativeCount * 15)));
      
      this.cache.set(`ethics:${text}`, ethics);
      return ethics;
    } catch (error) {
      console.error('Error en analyzeEthics:', error);
      return 50;
    }
  }

  /**
   * Realizar análisis completo de un texto
   */
  async analyze(text: string): Promise<AnalysisResult> {
    try {
      const sentiment = await this.analyzeSentiment(text);
      const keywords = this.extractKeywords(text);
      const coherence = await this.analyzeCoherence(text);
      const ethics = await this.analyzeEthics(text);
      const learning = await this.extractLearning(text);

      return {
        sentiment,
        keywords,
        coherence,
        ethics,
        learning
      };
    } catch (error) {
      console.error('Error en analyze:', error);
      return {
        sentiment: { label: 'NEUTRAL', score: 0.5 },
        keywords: [],
        coherence: 50,
        ethics: 50,
        learning: { newConcepts: [], patterns: [], insights: [] }
      };
    }
  }

  /**
   * Análisis de sentimiento
   */
  private async analyzeSentiment(text: string): Promise<{ label: string; score: number }> {
    try {
      const pipeline = this.pipelines.get('sentiment');
      if (!pipeline) return { label: 'NEUTRAL', score: 0.5 };

      const result = await pipeline(text);
      return {
        label: result[0]?.label || 'NEUTRAL',
        score: result[0]?.score || 0.5
      };
    } catch (error) {
      console.error('Error en analyzeSentiment:', error);
      return { label: 'NEUTRAL', score: 0.5 };
    }
  }

  /**
   * Extraer palabras clave
   */
  private extractKeywords(text: string): string[] {
    try {
      // Palabras comunes a ignorar
      const stopwords = new Set([
        'el', 'la', 'de', 'que', 'y', 'a', 'en', 'un', 'es', 'se', 'no', 'por', 'con', 'su', 'para', 'una', 'o', 'este', 'sí', 'porque', 'esta', 'son', 'entre', 'está', 'cuando', 'muy', 'sin', 'sobre', 'ser', 'tiene', 'también', 'me', 'hasta', 'hay', 'donde', 'han', 'quien', 'están', 'estado', 'desde', 'todo', 'nos', 'durante', 'estados', 'todos', 'uno', 'les', 'ni', 'contra', 'otros', 'fueron', 'ese', 'eso', 'había', 'ante', 'ellos', 'e', 'esto', 'mí', 'antes', 'algunos', 'qué', 'unos', 'yo', 'otro', 'otras', 'otra', 'él', 'tanto', 'esa', 'estos', 'mucho', 'quienes', 'sabe', 'nosotros', 'muchos', 'cual', 'sea', 'poco', 'ella', 'estar', 'haber', 'estas', 'estaba', 'estamos', 'algunas', 'algo', 'nosotras', 'mi', 'mis', 'tú', 'te', 'ti', 'tu', 'tus', 'ellas', 'nosotros', 'vosotros', 'vosotras', 'os', 'mío', 'mía', 'míos', 'mías', 'tuyo', 'tuya', 'tuyos', 'tuyas', 'suyo', 'suya', 'suyos', 'suyas', 'nuestro', 'nuestra', 'nuestros', 'nuestras', 'vuestro', 'vuestra', 'vuestros', 'vuestras', 'esos', 'esas', 'estoy', 'estás', 'estáis', 'estamos', 'estáis', 'están', 'estaré', 'estarás', 'estará', 'estaremos', 'estaréis', 'estarán'
      ]);

      const words = text.toLowerCase()
        .split(/\W+/)
        .filter(word => word.length > 3 && !stopwords.has(word));

      // Contar frecuencia
      const frequency: Map<string, number> = new Map();
      words.forEach(word => {
        frequency.set(word, (frequency.get(word) || 0) + 1);
      });

      // Retornar top 10 palabras
      return Array.from(frequency.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([word]) => word);
    } catch (error) {
      console.error('Error en extractKeywords:', error);
      return [];
    }
  }

  /**
   * Extraer aprendizaje del texto
   */
  private async extractLearning(text: string): Promise<{ newConcepts: string[]; patterns: string[]; insights: string[] }> {
    try {
      const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
      
      return {
        newConcepts: sentences.slice(0, 3).map(s => s.trim()),
        patterns: this.detectPatterns(text),
        insights: this.extractInsights(text)
      };
    } catch (error) {
      console.error('Error en extractLearning:', error);
      return { newConcepts: [], patterns: [], insights: [] };
    }
  }

  /**
   * Detectar patrones en el texto
   */
  private detectPatterns(text: string): string[] {
    const patterns: string[] = [];
    
    // Detectar patrones comunes
    if (text.includes('siempre') || text.includes('nunca')) patterns.push('absoluto');
    if (text.includes('porque') || text.includes('ya que')) patterns.push('causal');
    if (text.includes('sin embargo') || text.includes('pero')) patterns.push('contraste');
    if (text.includes('por lo tanto') || text.includes('entonces')) patterns.push('conclusión');
    if (text.includes('similar') || text.includes('como')) patterns.push('analogía');
    
    return patterns;
  }

  /**
   * Extraer insights del texto
   */
  private extractInsights(text: string): string[] {
    const insights: string[] = [];
    
    // Detectar insights
    if (text.length > 100) insights.push('Análisis profundo detectado');
    if (text.includes('?')) insights.push('Pregunta reflexiva presente');
    if (text.includes('!')) insights.push('Énfasis o emoción detectada');
    
    return insights;
  }

  /**
   * Generar embeddings para similitud
   */
  async generateEmbeddings(text: string): Promise<number[]> {
    try {
      const pipeline = this.pipelines.get('embeddings');
      if (!pipeline) return [];

      const result = await pipeline(text, { pooling: 'mean', normalize: true });
      return Array.from(result.data);
    } catch (error) {
      console.error('Error en generateEmbeddings:', error);
      return [];
    }
  }

  /**
   * Calcular similitud entre dos textos
   */
  async calculateSimilarity(text1: string, text2: string): Promise<number> {
    try {
      const emb1 = await this.generateEmbeddings(text1);
      const emb2 = await this.generateEmbeddings(text2);

      if (emb1.length === 0 || emb2.length === 0) return 0;

      // Cosine similarity
      let dotProduct = 0;
      let norm1 = 0;
      let norm2 = 0;

      for (let i = 0; i < emb1.length; i++) {
        dotProduct += emb1[i] * emb2[i];
        norm1 += emb1[i] * emb1[i];
        norm2 += emb2[i] * emb2[i];
      }

      return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
    } catch (error) {
      console.error('Error en calculateSimilarity:', error);
      return 0;
    }
  }
}

// Exportar instancia singleton
export const aiService = new OpenSourceAIService();
export type { AnalysisResult, AIServiceConfig };
