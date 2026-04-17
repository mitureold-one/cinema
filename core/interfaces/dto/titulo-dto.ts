export interface AvaliacaoDto {
  fonte: string;
  valor: string;
}

export type TipoTituloDto = 'filme' | 'serie' | 'episodio';

export interface TituloDto {
  titulo: string;
  ano: string;
  classificacao: string;
  lancamento: string;
  duracao: string;
  genero: string;
  diretor: string;
  roteirista: string;
  elenco: string;
  sinopse: string;
  idioma: string;
  pais: string;
  premios: string;
  poster: string;
  avaliacoes: AvaliacaoDto[];
  metascore: string;
  notaImdb: string;
  votosImdb: string;
  idImdb: string;
  tipo: TipoTituloDto;
  dvd: string;
  bilheteria: string;
  producao: string;
  site: string;
  totalTemporadas?: number;
  resposta: 'True' | 'False';
  erro?: string;
}
