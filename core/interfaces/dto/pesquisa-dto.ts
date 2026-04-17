import { TipoTituloDto } from './titulo-dto';

export interface PesquisaTituloDto {
  titulo: string;
  ano: string;
  idImdb: string;
  tipo: TipoTituloDto;
  poster: string;
}

export interface PesquisaDto {
  resultados: PesquisaTituloDto[];
  totalResultados: string;
  resposta: 'True' | 'False';
  erro?: string;
}
