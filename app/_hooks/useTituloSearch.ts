"use client";

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { PesquisaTituloDto } from '@/core/interfaces/dto/pesquisa-dto';

interface ApiBuscaResponse {
  resultados: PesquisaTituloDto[];
  total: number;
  paginaAtual: number;
  temMais: boolean;
  error?: string;
}

interface UseTituloSearchOptions {
  initialQuery?: string;
  initialPage?: number;
}

interface UseTituloSearchResult {
  query: string;
  loading: boolean;
  error: string | null;
  resultados: PesquisaTituloDto[];
  total: number;
  paginaAtual: number;
  temMais: boolean;
  setQuery: (value: string) => void;
  pesquisar: (term: string, page?: number) => Promise<void>;
  proximaPagina: () => Promise<void>;
  paginaAnterior: () => Promise<void>;
}

function updateUrl(term: string, page: number): void {
  const url = new URL(window.location.href);

  if (!term.trim()) {
    url.searchParams.delete('q');
    url.searchParams.delete('p');
  } else {
    url.searchParams.set('q', term);
    url.searchParams.set('p', String(page));
  }

  window.history.replaceState({}, '', url.toString());
}

export function useTituloSearch(
  options: UseTituloSearchOptions = {}
): UseTituloSearchResult {
  const searchParams = useSearchParams();

  const resolvedInitialQuery = useMemo(() => {
    const queryFromUrl = searchParams.get('q')?.trim() ?? '';
    return options.initialQuery ?? queryFromUrl;
  }, [options.initialQuery, searchParams]);

  const resolvedInitialPage = useMemo(() => {
    const pageFromUrl = Number.parseInt(searchParams.get('p') ?? '1', 10);
    if (!Number.isNaN(pageFromUrl) && pageFromUrl > 0) {
      return pageFromUrl;
    }

    return options.initialPage ?? 1;
  }, [options.initialPage, searchParams]);

  const [query, setQuery] = useState(resolvedInitialQuery);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultados, setResultados] = useState<PesquisaTituloDto[]>([]);
  const [total, setTotal] = useState(0);
  const [paginaAtual, setPaginaAtual] = useState(resolvedInitialPage);
  const [temMais, setTemMais] = useState(false);

  const buscarApi = useCallback(async (term: string, page: number = 1) => {
    const response = await fetch(
      `/api?q=${encodeURIComponent(term)}&p=${page}`,
      { cache: 'no-store' }
    );
    const data = (await response.json()) as ApiBuscaResponse;

    if (!response.ok) {
      throw new Error(data.error ?? 'Erro ao buscar titulos.');
    }

    return data;
  }, []);

  const pesquisar = useCallback(async (term: string, page: number = 1) => {
    const sanitizedTerm = term.trim();

    if (!sanitizedTerm) {
      setQuery('');
      setResultados([]);
      setTotal(0);
      setPaginaAtual(1);
      setTemMais(false);
      setError(null);
      updateUrl('', 1);
      return;
    }

    if (sanitizedTerm.length < 3) {
      setError('Digite pelo menos 3 caracteres para pesquisar.');
      setResultados([]);
      setTotal(0);
      setPaginaAtual(page);
      setTemMais(false);
      updateUrl('', 1);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await buscarApi(sanitizedTerm, page);

      setQuery(sanitizedTerm);
      setResultados(data.resultados ?? []);
      setTotal(data.total ?? 0);
      setPaginaAtual(data.paginaAtual ?? page);
      setTemMais(Boolean(data.temMais));
      updateUrl(sanitizedTerm, data.paginaAtual ?? page);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro inesperado na busca.';
      setError(message);
      setResultados([]);
      setTotal(0);
      setPaginaAtual(page);
      setTemMais(false);
    } finally {
      setLoading(false);
    }
  }, [buscarApi]);

  const proximaPagina = useCallback(async () => {
    if (!temMais || loading) {
      return;
    }

    await pesquisar(query, paginaAtual + 1);
  }, [loading, paginaAtual, pesquisar, query, temMais]);

  const paginaAnterior = useCallback(async () => {
    if (paginaAtual <= 1 || loading) {
      return;
    }

    await pesquisar(query, paginaAtual - 1);
  }, [loading, paginaAtual, pesquisar, query]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      if (resolvedInitialQuery) {
        void pesquisar(resolvedInitialQuery, resolvedInitialPage);
      }
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [pesquisar, resolvedInitialPage, resolvedInitialQuery]);

  return {
    query,
    loading,
    error,
    resultados,
    total,
    paginaAtual,
    temMais,
    setQuery,
    pesquisar,
    proximaPagina,
    paginaAnterior,
  };
}
