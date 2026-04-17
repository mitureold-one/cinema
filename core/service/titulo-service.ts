import { mapPesquisaDaoParaDto } from '../mapper/pesquisa-mapper';
import { mapTituloDaoParaDto } from '../mapper/titulo-mapper';
import { TituloDao } from '../interfaces/dao/titulo-dao';
import { PesquisaDao } from '../interfaces/dao/pesquisa-dao';
import { TituloDto } from '../interfaces/dto/titulo-dto';

interface ResultadoPesquisa {
  resultados: ReturnType<typeof mapPesquisaDaoParaDto>['resultados'];
  total: number;
  paginaAtual: number;
  temMais: boolean;
}

interface EpisodioTemporadaDao {
  Title: string;
  Released: string;
  Episode: string;
  imdbRating: string;
  imdbID: string;
}

interface TemporadaDao {
  Episodes?: EpisodioTemporadaDao[];
  Response: 'True' | 'False';
  Error?: string;
}

export interface EpisodioSerieDto {
  idImdb: string;
  titulo: string;
  numero: number;
  lancamento: string;
  notaImdb: string;
}

type TipoTituloPesquisa = 'movie' | 'series' | 'episode';

export class TituloService {
  private readonly baseUrl: string;
  private readonly apiKey: string;

  constructor() {
    this.baseUrl = process.env.OMDB_API_URL ?? 'https://www.omdbapi.com/';
    this.apiKey = process.env.OMDB_API_KEY ?? '';
  }

  private normalizarTermo(termo: string): string {
    return termo.trim();
  }

  private normalizarPagina(paginaSolicitada: number): number {
    const paginaInteira = Number.isFinite(paginaSolicitada) ? Math.floor(paginaSolicitada) : 1;
    return Math.max(1, paginaInteira);
  }

  async pesquisarFilmes(
    termo: string,
    paginaSolicitada: number = 1,
    tipo?: TipoTituloPesquisa
  ): Promise<ResultadoPesquisa> {
    const termoNormalizado = this.normalizarTermo(termo);
    const paginaNormalizada = this.normalizarPagina(paginaSolicitada);

    if (termoNormalizado.length < 3) {
      throw new Error('O termo de busca precisa de pelo menos 3 caracteres.');
    }

    if (!this.apiKey) {
      throw new Error('OMDB_API_KEY nao configurada no ambiente.');
    }

    const url = new URL(this.baseUrl);
    url.searchParams.set('apikey', this.apiKey);
    url.searchParams.set('s', termoNormalizado);
    url.searchParams.set('page', String(paginaNormalizada));

    if (tipo) {
      url.searchParams.set('type', tipo);
    }

    const response = await fetch(url, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error('Falha ao consultar a API externa.');
    }

    const data = (await response.json()) as PesquisaDao;

    if (data.Response === 'False') {
      throw new Error(data.Error ?? 'Nenhum titulo encontrado.');
    }

    const pesquisaDto = mapPesquisaDaoParaDto(data);
    const total = Number.parseInt(pesquisaDto.totalResultados, 10) || 0;

    return {
      resultados: pesquisaDto.resultados,
      total,
      paginaAtual: paginaNormalizada,
      temMais: total > paginaNormalizada * 10,
    };
  }

  async buscarTituloExato(
    titulo: string,
    tipo?: TipoTituloPesquisa
  ): Promise<TituloDto> {
    const tituloNormalizado = this.normalizarTermo(titulo);

    if (tituloNormalizado.length < 3) {
      throw new Error('O titulo precisa de pelo menos 3 caracteres.');
    }

    if (!this.apiKey) {
      throw new Error('OMDB_API_KEY nao configurada no ambiente.');
    }

    const url = new URL(this.baseUrl);
    url.searchParams.set('apikey', this.apiKey);
    url.searchParams.set('t', tituloNormalizado);

    if (tipo) {
      url.searchParams.set('type', tipo);
    }

    const response = await fetch(url, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error('Falha ao consultar a API externa.');
    }

    const data = (await response.json()) as TituloDao;

    if (data.Response === 'False') {
      throw new Error(data.Error ?? 'Nenhum titulo encontrado.');
    }

    return mapTituloDaoParaDto(data);
  }

  async buscarTituloPorId(
    imdbId: string,
    tipo?: TipoTituloPesquisa
  ): Promise<TituloDto> {
    const imdbIdNormalizado = imdbId.trim();

    if (!imdbIdNormalizado) {
      throw new Error('O imdbID precisa ser informado.');
    }

    if (!this.apiKey) {
      throw new Error('OMDB_API_KEY nao configurada no ambiente.');
    }

    const url = new URL(this.baseUrl);
    url.searchParams.set('apikey', this.apiKey);
    url.searchParams.set('i', imdbIdNormalizado);

    if (tipo) {
      url.searchParams.set('type', tipo);
    }

    const response = await fetch(url, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error('Falha ao consultar a API externa.');
    }

    const data = (await response.json()) as TituloDao;

    if (data.Response === 'False') {
      throw new Error(data.Error ?? 'Nenhum titulo encontrado.');
    }

    return mapTituloDaoParaDto(data);
  }

  async listarEpisodiosDaTemporada(
    imdbId: string,
    temporada: number = 1
  ): Promise<EpisodioSerieDto[]> {
    const imdbIdNormalizado = imdbId.trim();

    if (!imdbIdNormalizado) {
      throw new Error('O imdbID precisa ser informado.');
    }

    if (temporada < 1) {
      throw new Error('A temporada precisa ser maior que zero.');
    }

    if (!this.apiKey) {
      throw new Error('OMDB_API_KEY nao configurada no ambiente.');
    }

    const url = new URL(this.baseUrl);
    url.searchParams.set('apikey', this.apiKey);
    url.searchParams.set('i', imdbIdNormalizado);
    url.searchParams.set('Season', String(temporada));

    const response = await fetch(url, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error('Falha ao consultar episodios na API externa.');
    }

    const data = (await response.json()) as TemporadaDao;

    if (data.Response === 'False') {
      throw new Error(data.Error ?? 'Nao foi possivel carregar episodios.');
    }

    return (data.Episodes ?? []).map((episodio) => ({
      idImdb: episodio.imdbID,
      titulo: episodio.Title,
      numero: Number.parseInt(episodio.Episode, 10) || 0,
      lancamento: episodio.Released,
      notaImdb: episodio.imdbRating,
    }));
  }
}