import { TituloService } from '@/core/service/titulo-service';

interface CarrosselFilmeDto {
  idImdb: string;
  titulo: string;
  ano: string;
  poster: string;
  notaImdb: string;
}

export async function carregarCarrosselDiretor(
  filmes: string[],
  limite: number = 4
): Promise<CarrosselFilmeDto[]> {
  const tituloService = new TituloService();
  const filmesEmDestaque = filmes.slice(0, limite);

  const resultados = await Promise.allSettled(
    filmesEmDestaque.map((filme) => tituloService.buscarTituloExato(filme, 'movie'))
  );

  return resultados
    .filter(
      (
        resultado,
      ): resultado is PromiseFulfilledResult<Awaited<ReturnType<typeof tituloService.buscarTituloExato>>> =>
        resultado.status === 'fulfilled'
    )
    .map((resultado) => ({
      idImdb: resultado.value.idImdb,
      titulo: resultado.value.titulo,
      ano: resultado.value.ano,
      poster: resultado.value.poster,
      notaImdb: resultado.value.notaImdb,
    }));
}