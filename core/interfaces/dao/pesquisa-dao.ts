import { TituloTipo } from './titulo-dao';

export interface PesquisaTituloDao {
      Title: string;
      Year: string;
      imdbID: string;
      Type: TituloTipo;
      Poster: string;
}

export interface PesquisaDao {
      Search: PesquisaTituloDao[];
      totalResults: string;
      Response: 'True' | 'False';
      Error?: string;
}