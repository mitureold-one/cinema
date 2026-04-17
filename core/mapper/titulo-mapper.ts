import { TituloDao, TituloTipo } from '../interfaces/dao/titulo-dao';
import { TipoTituloDto, TituloDto } from '../interfaces/dto/titulo-dto';

const tipoParaDto: Record<TituloTipo, TipoTituloDto> = {
  movie: 'filme',
  series: 'serie',
  episode: 'episodio',
};

export function mapTituloDaoParaDto(tituloDao: TituloDao): TituloDto {
  const avaliacoes = Array.isArray(tituloDao.Ratings)
    ? tituloDao.Ratings.map((rating) => ({
        fonte: rating.Source,
        valor: rating.Value,
      }))
    : [];

  return {
    titulo: tituloDao.Title,
    ano: tituloDao.Year,
    classificacao: tituloDao.Rated,
    lancamento: tituloDao.Released,
    duracao: tituloDao.Runtime,
    genero: tituloDao.Genre,
    diretor: tituloDao.Director,
    roteirista: tituloDao.Writer,
    elenco: tituloDao.Actors,
    sinopse: tituloDao.Plot,
    idioma: tituloDao.Language,
    pais: tituloDao.Country,
    premios: tituloDao.Awards,
    poster: tituloDao.Poster,
    avaliacoes,
    metascore: tituloDao.Metascore,
    notaImdb: tituloDao.imdbRating,
    votosImdb: tituloDao.imdbVotes,
    idImdb: tituloDao.imdbID,
    tipo: tipoParaDto[tituloDao.Type],
    dvd: tituloDao.DVD,
    bilheteria: tituloDao.BoxOffice,
    producao: tituloDao.Production,
    site: tituloDao.Website,
    totalTemporadas: tituloDao.TotalSeasons
      ? Number.parseInt(tituloDao.TotalSeasons, 10) || undefined
      : undefined,
    resposta: tituloDao.Response,
    erro: tituloDao.Error,
  };
}
