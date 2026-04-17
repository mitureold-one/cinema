import Image from 'next/image';
import Link from 'next/link';
import styles from '../../detalhes/[id]/page.module.css';
import { criarHrefDetalhe, DetalhePageData } from '@/app/_lib/detalhes';

interface DetalheConteudoProps extends DetalhePageData {
  id: string;
}

export default function DetalheConteudo({
  id,
  titulo,
  mensagem,
  temporadaAtual,
  epPageAtual,
  totalPaginasEpisodios,
  episodiosPaginados,
  mensagemEpisodios,
}: DetalheConteudoProps) {
  return (
    <>
      {mensagem ? <p className={styles.error}>{mensagem}</p> : null}

      {titulo ? (
        <article className={styles.card}>
          <div className={styles.posterWrap}>
            <Image
              src={titulo.poster !== 'N/A' ? titulo.poster : '/placeholder.png'}
              alt={titulo.titulo}
              fill
              className={styles.poster}
            />
          </div>

          <div className={styles.info}>
            <p className={styles.kicker}>{titulo.tipo.toUpperCase()}</p>
            <h1 className={styles.title}>{titulo.titulo}</h1>
            <p className={styles.meta}>
              {titulo.ano} • {titulo.duracao} • IMDB {titulo.notaImdb}
            </p>
            <p className={styles.plot}>{titulo.sinopse}</p>

            <section className={styles.avaliacoesSection}>
              <h2 className={styles.avaliacoesTitle}>Avaliacoes</h2>

              {titulo.avaliacoes.length > 0 ? (
                <ul className={styles.avaliacoesList}>
                  {titulo.avaliacoes.map((avaliacao, index) => (
                    <li key={`${avaliacao.fonte}-${index}`} className={styles.avaliacaoItem}>
                      <span className={styles.avaliacaoFonte}>{avaliacao.fonte}</span>
                      <span className={styles.avaliacaoValor}>{avaliacao.valor}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.avaliacoesEmpty}>Sem avaliacoes disponiveis.</p>
              )}
            </section>

            <dl className={styles.detailsGrid}>
              <div>
                <dt>Diretor</dt>
                <dd>{titulo.diretor}</dd>
              </div>
              <div>
                <dt>Roteirista</dt>
                <dd>{titulo.roteirista}</dd>
              </div>
              <div>
                <dt>Elenco</dt>
                <dd>{titulo.elenco}</dd>
              </div>
              <div>
                <dt>Genero</dt>
                <dd>{titulo.genero}</dd>
              </div>
              <div>
                <dt>Pais</dt>
                <dd>{titulo.pais}</dd>
              </div>
              <div>
                <dt>Premios</dt>
                <dd>{titulo.premios}</dd>
              </div>
            </dl>

            {titulo.tipo === 'serie' ? (
              <section className={styles.episodiosSection}>
                <div className={styles.episodiosHeader}>
                  <h2 className={styles.episodiosTitle}>Episodios da temporada {temporadaAtual}</h2>

                  <div className={styles.episodiosPagination}>
                    {temporadaAtual > 1 ? (
                      <Link
                        className={styles.episodiosPageButton}
                        href={criarHrefDetalhe(id, temporadaAtual - 1, 1)}
                      >
                        Temporada anterior
                      </Link>
                    ) : (
                      <span className={styles.episodiosPageButtonDisabled}>Temporada anterior</span>
                    )}

                    {titulo.totalTemporadas && temporadaAtual < titulo.totalTemporadas ? (
                      <Link
                        className={styles.episodiosPageButton}
                        href={criarHrefDetalhe(id, temporadaAtual + 1, 1)}
                      >
                        Proxima temporada
                      </Link>
                    ) : (
                      <span className={styles.episodiosPageButtonDisabled}>Proxima temporada</span>
                    )}
                  </div>
                </div>

                {mensagemEpisodios ? (
                  <p className={styles.episodiosError}>{mensagemEpisodios}</p>
                ) : episodiosPaginados.length > 0 ? (
                  <>
                    <div className={styles.episodiosPaginationSecondary}>
                      {epPageAtual > 1 ? (
                        <Link
                          className={styles.episodiosPageButton}
                          href={criarHrefDetalhe(id, temporadaAtual, epPageAtual - 1)}
                        >
                          Episodios anteriores
                        </Link>
                      ) : (
                        <span className={styles.episodiosPageButtonDisabled}>Episodios anteriores</span>
                      )}

                      <span className={styles.episodiosPageIndicator}>
                        Pagina {epPageAtual} de {totalPaginasEpisodios}
                      </span>

                      {epPageAtual < totalPaginasEpisodios ? (
                        <Link
                          className={styles.episodiosPageButton}
                          href={criarHrefDetalhe(id, temporadaAtual, epPageAtual + 1)}
                        >
                          Proximos episodios
                        </Link>
                      ) : (
                        <span className={styles.episodiosPageButtonDisabled}>Proximos episodios</span>
                      )}
                    </div>

                    <ul className={styles.episodiosList}>
                      {episodiosPaginados.map((episodio) => (
                        <li key={episodio.idImdb} className={styles.episodioItem}>
                          <span className={styles.episodioNumero}>EP {episodio.numero}</span>
                          <span className={styles.episodioTitulo}>{episodio.titulo}</span>
                          <span className={styles.episodioMeta}>
                            {episodio.lancamento} • IMDB {episodio.notaImdb}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className={styles.episodiosError}>Sem episodios disponiveis.</p>
                )}
              </section>
            ) : null}
          </div>
        </article>
      ) : null}
    </>
  );
}