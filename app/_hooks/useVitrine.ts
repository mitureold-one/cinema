"use client";

import { useEffect, useState } from 'react';
import { PesquisaTituloDto } from '@/core/interfaces/dto/pesquisa-dto';

interface ApiBuscaResponse {
  resultados: PesquisaTituloDto[];
  total: number;
  paginaAtual: number;
  temMais: boolean;
  error?: string;
}

interface UseVitrineOptions {
  termo: string;
  tipo: 'movie' | 'series' | 'episode';
  page?: number;
}

interface UseVitrineResult {
  resultados: PesquisaTituloDto[];
  loading: boolean;
  error: string | null;
}

export function useVitrine({ termo, tipo, page = 1 }: UseVitrineOptions): UseVitrineResult {
  const [resultados, setResultados] = useState<PesquisaTituloDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const sanitizedTermo = termo.trim();
    const controller = new AbortController();

    async function carregarVitrine(): Promise<void> {
      if (!sanitizedTermo) {
        setResultados([]);
        setError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api?q=${encodeURIComponent(sanitizedTermo)}&p=${page}&type=${tipo}`,
          { cache: 'no-store', signal: controller.signal }
        );

        const data = (await response.json()) as ApiBuscaResponse;

        if (!response.ok) {
          throw new Error(data.error ?? 'Erro ao carregar vitrine.');
        }

        setResultados(data.resultados ?? []);
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }

        const message = err instanceof Error ? err.message : 'Erro ao carregar vitrine.';
        setError(message);
        setResultados([]);
      } finally {
        setLoading(false);
      }
    }

    void carregarVitrine();

    return () => {
      controller.abort();
    };
  }, [page, termo, tipo]);

  return {
    resultados,
    loading,
    error,
  };
}