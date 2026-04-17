import { PesquisaDao, PesquisaTituloDao } from '../interfaces/dao/pesquisa-dao';
import { TituloTipo } from '../interfaces/dao/titulo-dao';
import { PesquisaDto, PesquisaTituloDto } from '../interfaces/dto/pesquisa-dto';
import { TipoTituloDto } from '../interfaces/dto/titulo-dto';

const tipoParaDto: Record<TituloTipo, TipoTituloDto> = {
  movie: 'filme',
  series: 'serie',
  episode: 'episodio',
};

export function mapPesquisaTituloDaoParaDto(item: PesquisaTituloDao): PesquisaTituloDto {
  return {
    titulo: item.Title,
    ano: item.Year,
    idImdb: item.imdbID,
    tipo: tipoParaDto[item.Type],
    poster: item.Poster,
  };
}

export function mapPesquisaDaoParaDto(pesquisaDao: PesquisaDao): PesquisaDto {
  const resultados = Array.isArray(pesquisaDao.Search)
    ? pesquisaDao.Search.map(mapPesquisaTituloDaoParaDto)
    : [];

  return {
    resultados,
    totalResultados: pesquisaDao.totalResults ?? '0',
    resposta: pesquisaDao.Response ?? 'False',
    erro: pesquisaDao.Error,
  };
}
