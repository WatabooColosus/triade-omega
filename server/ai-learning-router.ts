/**
 * Router tRPC para Motor de Aprendizaje IA
 * Expone endpoints para análisis de texto y métricas de aprendizaje
 */

import { publicProcedure, router } from './_core/trpc';
import { aiLearningEngine } from './ai-learning-engine';
import { z } from 'zod';

export const aiLearningRouter = router({
  /**
   * Analizar un texto
   */
  analyzeText: publicProcedure
    .input(z.object({
      text: z.string().min(1, 'El texto no puede estar vacío'),
    }))
    .query(({ input }: any) => {
      const analysis = aiLearningEngine.analyzeText(input.text);
      return {
        success: true,
        data: analysis
      };
    }),

  /**
   * Obtener métricas de aprendizaje
   */
  getMetrics: publicProcedure
    .query((): any => {
      const metrics = aiLearningEngine.getMetrics();
      return {
        success: true,
        data: {
          totalAnalyzed: metrics.totalAnalyzed,
          avgCoherence: Math.round(metrics.avgCoherence * 100) / 100,
          avgEthics: Math.round(metrics.avgEthics * 100) / 100,
          learningGain: Math.round(metrics.learningGain * 100) / 100,
          topConcepts: Array.from(metrics.concepts.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10)
            .map(([concept, count]) => ({ concept, count })),
          topPatterns: Array.from(metrics.patterns.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10)
            .map(([pattern, count]) => ({ pattern, count })),
        }
      };
    }),

  /**
   * Calcular similitud entre dos textos
   */
  calculateSimilarity: publicProcedure
    .input(z.object({
      text1: z.string().min(1),
      text2: z.string().min(1),
    }))
    .query(({ input }: any) => {
      const similarity = aiLearningEngine.calculateSimilarity(input.text1, input.text2);
      return {
        success: true,
        data: {
          similarity: Math.round(similarity * 10000) / 10000,
          percentage: Math.round(similarity * 100)
        }
      };
    }),

  /**
   * Detectar anomalías en textos
   */
  detectAnomalies: publicProcedure
    .input(z.object({
      texts: z.array(z.string().min(1)).min(2),
    }))
    .query(({ input }: any) => {
      const anomaly = aiLearningEngine.detectAnomalies(input.texts);
      return {
        success: true,
        data: {
          anomalous: anomaly.anomalous,
          reason: anomaly.reason,
          severity: Math.round(anomaly.severity * 100) / 100,
        }
      };
    }),

  /**
   * Analizar múltiples textos (batch)
   */
  analyzeBatch: publicProcedure
    .input(z.object({
      texts: z.array(z.string().min(1)).min(1).max(100),
    }))
    .query(({ input }: any) => {
      const analyses = input.texts.map((text: string) => aiLearningEngine.analyzeText(text));
      
      const avgCoherence = analyses.reduce((sum: number, a: any) => sum + a.coherence, 0) / analyses.length;
      const avgEthics = analyses.reduce((sum: number, a: any) => sum + a.ethics, 0) / analyses.length;
      
      return {
        success: true,
        data: {
          count: analyses.length,
          avgCoherence: Math.round(avgCoherence * 100) / 100,
          avgEthics: Math.round(avgEthics * 100) / 100,
          analyses: analyses.map((a: any) => ({
            coherence: Math.round(a.coherence * 100) / 100,
            ethics: Math.round(a.ethics * 100) / 100,
            sentiment: a.sentiment,
            keywords: a.keywords,
            complexity: Math.round(a.complexity * 100) / 100,
          }))
        }
      };
    }),
});
