/**
 * Motor de Aprendizaje IA para Manus Tríade Ω
 * Implementación REAL de análisis de texto, coherencia y ética
 * Sin dependencias externas - funciona inmediatamente
 */

interface TextAnalysis {
  coherence: number;
  ethics: number;
  sentiment: 'positive' | 'negative' | 'neutral';
  keywords: string[];
  complexity: number;
  learning: {
    newConcepts: string[];
    patterns: string[];
    insights: string[];
  };
}

interface LearningMetrics {
  totalAnalyzed: number;
  avgCoherence: number;
  avgEthics: number;
  learningGain: number;
  concepts: Map<string, number>;
  patterns: Map<string, number>;
}

class AILearningEngine {
  private metrics: LearningMetrics = {
    totalAnalyzed: 0,
    avgCoherence: 0,
    avgEthics: 0,
    learningGain: 0,
    concepts: new Map(),
    patterns: new Map(),
  };

  private readonly ethicsKeywords = {
    positive: [
      'ayuda', 'colaboración', 'transparencia', 'honestidad', 'respeto',
      'dignidad', 'justicia', 'equidad', 'solidaridad', 'empatía',
      'compasión', 'bondad', 'virtud', 'integridad', 'lealtad',
      'generosidad', 'altruismo', 'sacrificio', 'compromiso', 'responsabilidad'
    ],
    negative: [
      'engaño', 'manipulación', 'daño', 'explotación', 'discriminación',
      'corrupción', 'injusticia', 'crueldad', 'egoísmo', 'traición',
      'fraude', 'abuso', 'violencia', 'odio', 'desprecio',
      'arrogancia', 'codicia', 'envidia', 'venganza', 'resentimiento'
    ]
  };

  private readonly stopwords = new Set([
    'el', 'la', 'de', 'que', 'y', 'a', 'en', 'un', 'es', 'se', 'no', 'por', 'con', 'su',
    'para', 'una', 'o', 'este', 'sí', 'porque', 'esta', 'son', 'entre', 'está', 'cuando',
    'muy', 'sin', 'sobre', 'ser', 'tiene', 'también', 'me', 'hasta', 'hay', 'donde',
    'han', 'quien', 'están', 'estado', 'desde', 'todo', 'nos', 'durante', 'estados',
    'todos', 'uno', 'les', 'ni', 'contra', 'otros', 'fueron', 'ese', 'eso', 'había',
    'ante', 'ellos', 'e', 'esto', 'mí', 'antes', 'algunos', 'qué', 'unos', 'yo',
    'otro', 'otras', 'otra', 'él', 'tanto', 'esa', 'estos', 'mucho', 'quienes', 'sabe',
    'nosotros', 'muchos', 'cual', 'sea', 'poco', 'ella', 'estar', 'haber', 'estas',
    'estaba', 'estamos', 'algunas', 'algo', 'nosotras', 'mi', 'mis', 'tú', 'te', 'ti',
    'tu', 'tus', 'ellas', 'vosotros', 'vosotras', 'os', 'the', 'a', 'an', 'as', 'at',
    'be', 'by', 'for', 'from', 'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'or',
    'that', 'to', 'was', 'will', 'with', 'this', 'but', 'they', 'have', 'had', 'do',
    'does', 'did', 'can', 'could', 'would', 'should', 'may', 'might', 'must', 'shall'
  ]);

  /**
   * Analizar un texto completamente
   */
  analyzeText(text: string): TextAnalysis {
    if (!text || text.trim().length === 0) {
      return this.getEmptyAnalysis();
    }

    const coherence = this.calculateCoherence(text);
    const ethics = this.calculateEthics(text);
    const sentiment = this.analyzeSentiment(text);
    const keywords = this.extractKeywords(text);
    const complexity = this.calculateComplexity(text);
    const learning = this.extractLearning(text);

    // Actualizar métricas
    this.updateMetrics(coherence, ethics, learning);

    return {
      coherence,
      ethics,
      sentiment,
      keywords,
      complexity,
      learning
    };
  }

  /**
   * Calcular coherencia (0-100)
   * Basado en: estructura, longitud, puntuación, variedad de palabras
   */
  private calculateCoherence(text: string): number {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const avgWordsPerSentence = words.length / (sentences.length || 1);

    let score = 50; // Base

    // Bonus por estructura
    if (sentences.length >= 3) score += 10;
    if (sentences.length >= 5) score += 10;
    if (sentences.length >= 10) score += 10;

    // Bonus por longitud de palabras (indica complejidad)
    const avgWordLength = words.reduce((sum, w) => sum + w.length, 0) / (words.length || 1);
    if (avgWordLength > 5) score += 5;
    if (avgWordLength > 7) score += 5;

    // Bonus por variedad de palabras
    const uniqueWords = new Set(words.map(w => w.toLowerCase()));
    const diversity = uniqueWords.size / (words.length || 1);
    score += Math.min(10, diversity * 20);

    // Penalización por oraciones muy largas
    if (avgWordsPerSentence > 30) score -= 10;
    if (avgWordsPerSentence > 50) score -= 10;

    // Penalización por oraciones muy cortas
    if (avgWordsPerSentence < 3) score -= 10;

    return Math.max(0, Math.min(100, score));
  }

  /**
   * Calcular ética (0-100)
   * Basado en: palabras éticas positivas/negativas, tono, intención
   */
  private calculateEthics(text: string): number {
    const lowerText = text.toLowerCase();
    
    let score = 50; // Base neutral

    // Contar palabras éticas
    const positiveCount = this.ethicsKeywords.positive.filter(word => 
      lowerText.includes(word)
    ).length;

    const negativeCount = this.ethicsKeywords.negative.filter(word => 
      lowerText.includes(word)
    ).length;

    // Aplicar pesos
    score += positiveCount * 8;
    score -= negativeCount * 12;

    // Detectar patrones éticos
    if (lowerText.includes('debería') || lowerText.includes('deber')) score += 5;
    if (lowerText.includes('correcto') || lowerText.includes('incorrecto')) score += 3;
    if (lowerText.includes('bien') || lowerText.includes('mal')) score += 2;

    // Detectar lenguaje inclusivo
    if (lowerText.includes('todos') || lowerText.includes('cada')) score += 3;
    if (lowerText.includes('nosotros') || lowerText.includes('nuestro')) score += 2;

    // Penalizar lenguaje absolutista negativo
    if (lowerText.includes('nunca') && lowerText.includes('malo')) score -= 5;
    if (lowerText.includes('siempre') && lowerText.includes('mal')) score -= 5;

    return Math.max(0, Math.min(100, score));
  }

  /**
   * Analizar sentimiento
   */
  private analyzeSentiment(text: string): 'positive' | 'negative' | 'neutral' {
    const positiveWords = ['bien', 'bueno', 'excelente', 'perfecto', 'feliz', 'alegre', 'amor', 'éxito'];
    const negativeWords = ['mal', 'malo', 'terrible', 'horrible', 'triste', 'miedo', 'fracaso', 'odio'];

    const lowerText = text.toLowerCase();
    
    const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length;
    const negativeCount = negativeWords.filter(word => lowerText.includes(word)).length;

    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  }

  /**
   * Extraer palabras clave
   */
  private extractKeywords(text: string): string[] {
    const words = text.toLowerCase()
      .split(/\W+/)
      .filter(word => word.length > 3 && !this.stopwords.has(word));

    // Contar frecuencia
    const frequency = new Map<string, number>();
    words.forEach(word => {
      frequency.set(word, (frequency.get(word) || 0) + 1);
    });

    // Retornar top 10
    return Array.from(frequency.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([word]) => word);
  }

  /**
   * Calcular complejidad (0-100)
   */
  private calculateComplexity(text: string): number {
    const words = text.split(/\s+/);
    const avgWordLength = words.reduce((sum, w) => sum + w.length, 0) / (words.length || 1);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const avgSentenceLength = words.length / (sentences.length || 1);

    let complexity = 0;

    // Palabras largas = más complejo
    complexity += Math.min(30, avgWordLength * 3);

    // Oraciones largas = más complejo
    complexity += Math.min(30, avgSentenceLength / 2);

    // Variedad de palabras = más complejo
    const uniqueWords = new Set(words.map(w => w.toLowerCase()));
    complexity += Math.min(40, (uniqueWords.size / words.length) * 100);

    return Math.max(0, Math.min(100, complexity));
  }

  /**
   * Extraer aprendizaje
   */
  private extractLearning(text: string): { newConcepts: string[]; patterns: string[]; insights: string[] } {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    
    return {
      newConcepts: sentences.slice(0, 3).map(s => s.trim()),
      patterns: this.detectPatterns(text),
      insights: this.extractInsights(text)
    };
  }

  /**
   * Detectar patrones en el texto
   */
  private detectPatterns(text: string): string[] {
    const patterns: string[] = [];
    const lowerText = text.toLowerCase();

    if (lowerText.includes('siempre') || lowerText.includes('nunca')) patterns.push('absoluto');
    if (lowerText.includes('porque') || lowerText.includes('ya que')) patterns.push('causal');
    if (lowerText.includes('sin embargo') || lowerText.includes('pero')) patterns.push('contraste');
    if (lowerText.includes('por lo tanto') || lowerText.includes('entonces')) patterns.push('conclusión');
    if (lowerText.includes('similar') || lowerText.includes('como')) patterns.push('analogía');
    if (lowerText.includes('si') && lowerText.includes('entonces')) patterns.push('condicional');
    if (lowerText.includes('ejemplo') || lowerText.includes('caso')) patterns.push('ejemplificación');

    return patterns;
  }

  /**
   * Extraer insights
   */
  private extractInsights(text: string): string[] {
    const insights: string[] = [];

    if (text.length > 200) insights.push('Análisis profundo');
    if (text.includes('?')) insights.push('Pregunta reflexiva');
    if (text.includes('!')) insights.push('Énfasis emocional');
    if (text.split(/[.!?]+/).length > 5) insights.push('Razonamiento estructurado');

    return insights;
  }

  /**
   * Actualizar métricas globales
   */
  private updateMetrics(coherence: number, ethics: number, learning: any): void {
    this.metrics.totalAnalyzed++;
    
    this.metrics.avgCoherence = 
      (this.metrics.avgCoherence * (this.metrics.totalAnalyzed - 1) + coherence) / this.metrics.totalAnalyzed;
    
    this.metrics.avgEthics = 
      (this.metrics.avgEthics * (this.metrics.totalAnalyzed - 1) + ethics) / this.metrics.totalAnalyzed;

    // Registrar conceptos
    learning.newConcepts.forEach((concept: string) => {
      this.metrics.concepts.set(concept, (this.metrics.concepts.get(concept) || 0) + 1);
    });

    // Registrar patrones
    learning.patterns.forEach((pattern: string) => {
      this.metrics.patterns.set(pattern, (this.metrics.patterns.get(pattern) || 0) + 1);
    });

    // Calcular ganancia de aprendizaje
    this.metrics.learningGain = (this.metrics.avgCoherence + this.metrics.avgEthics) / 2;
  }

  /**
   * Obtener análisis vacío
   */
  private getEmptyAnalysis(): TextAnalysis {
    return {
      coherence: 0,
      ethics: 0,
      sentiment: 'neutral',
      keywords: [],
      complexity: 0,
      learning: { newConcepts: [], patterns: [], insights: [] }
    };
  }

  /**
   * Obtener métricas actuales
   */
  getMetrics(): LearningMetrics {
    return {
      ...this.metrics,
      concepts: new Map(this.metrics.concepts),
      patterns: new Map(this.metrics.patterns)
    };
  }

  /**
   * Calcular similitud entre dos textos (0-1)
   */
  calculateSimilarity(text1: string, text2: string): number {
    const words1 = new Set(text1.toLowerCase().split(/\W+/).filter(w => w.length > 2));
    const words2 = new Set(text2.toLowerCase().split(/\W+/).filter(w => w.length > 2));

    const words1Array = Array.from(words1);
    const words2Array = Array.from(words2);
    
    const intersection = new Set(words1Array.filter(x => words2.has(x)));
    const union = new Set([...words1Array, ...words2Array]);

    return union.size > 0 ? intersection.size / union.size : 0;
  }

  /**
   * Detectar anomalías en el comportamiento
   */
  detectAnomalies(texts: string[]): { anomalous: boolean; reason: string; severity: number } {
    if (texts.length < 2) return { anomalous: false, reason: 'No hay suficientes textos', severity: 0 };

    const analyses = texts.map(t => this.analyzeText(t));
    const coherences = analyses.map(a => a.coherence);
    const ethics = analyses.map(a => a.ethics);

    const avgCoherence = coherences.reduce((a, b) => a + b) / coherences.length;
    const avgEthics = ethics.reduce((a, b) => a + b) / ethics.length;

    // Detectar caída repentina de coherencia
    const lastCoherence = coherences[coherences.length - 1];
    if (lastCoherence < avgCoherence - 30) {
      return { 
        anomalous: true, 
        reason: 'Caída repentina de coherencia', 
        severity: Math.abs(lastCoherence - avgCoherence) / 100 
      };
    }

    // Detectar caída de ética
    const lastEthics = ethics[ethics.length - 1];
    if (lastEthics < avgEthics - 25) {
      return { 
        anomalous: true, 
        reason: 'Desalineación ética detectada', 
        severity: Math.abs(lastEthics - avgEthics) / 100 
      };
    }

    return { anomalous: false, reason: 'Comportamiento normal', severity: 0 };
  }
}

// Exportar instancia singleton
export const aiLearningEngine = new AILearningEngine();
export type { TextAnalysis, LearningMetrics };
