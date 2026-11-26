// Consulta do aluno, como no Figma "03 · Consultar aluno · tela única" (aprovado).
// Os dados e as ações (busca, reativar, relatório, matrícula) continuam na lógica existente do main.js:
// ela avisa esta tela por eventos e esta tela aciona os botões dela.
import { useEffect, useMemo, useState } from 'react';
import { Icon } from '@consistem/portal-ds';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const https = (v) => { try { const u = new URL(v); return u.protocol === 'https:' ? u.href : null; } catch { return null; } };
const pct = (n) => Math.min(100, Math.max(0, Number(n) || 0));
const clicar = (seletor) => document.querySelector(seletor)?.click();

const ORDENS = [
  ['recentes', 'Mais recentes primeiro'],
  ['progresso-desc', 'Maior progresso'],
  ['progresso-asc', 'Menor progresso'],
  ['nome', 'Nome (A–Z)'],
];

function ordenar(lista, modo) {
  const c = [...lista];
  if (modo === 'progresso-desc') c.sort((a, b) => pct(b.percentual) - pct(a.percentual));
  if (modo === 'progresso-asc') c.sort((a, b) => pct(a.percentual) - pct(b.percentual));
  if (modo === 'nome') c.sort((a, b) => String(a.titulo_curso || '').localeCompare(String(b.titulo_curso || ''), 'pt-BR'));
  return c;
}

// Ícones de traço no padrão do DS (grade 24, 1,75, currentColor). O conjunto Icon do DS não tem estes três.
const Traco = ({ children }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const IconeTendencia = () => <Traco><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></Traco>;
const IconePremio = () => <Traco><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></Traco>;
const IconeEstrela = () => <Traco><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></Traco>;

function Chip({ tom = 'neutro', children }) {
  return <span className={`cons-chip cons-chip--${tom}`}>{children}</span>;
}

function Kpi({ rotulo, valor, sub, icone, escuro }) {
  return (
    <div className={`cons-kpi${escuro ? ' cons-kpi--escuro' : ''}`}>
      <span className="cons-kpi__icone">{icone}</span>
      <span className="cons-kpi__rotulo">{rotulo}</span>
      <span className="cons-kpi__valor">{valor}</span>
      <span className="cons-kpi__sub">{sub}</span>
    </div>
  );
}

function CartaoCurso({ c }) {
  const p = pct(c.percentual);
  const concluido = c.concluido || p >= 100;
  const bloqueado = c.acessoAtivo === false;
  const sincronizando = c.acessoSincronizando === true || (c.acessoAtivo === undefined && c.statusMatricula === undefined);
  const turma = c.turma && c.turma !== 'null' ? c.turma : '';
  const imagem = https(c.imagem);
  const acesso = https(c.acessoUrl) || 'https://app.hotscool.com/';
  const certificado = https(c.certificadoUrl);
  const podeReativar = Number.isSafeInteger(Number(c.id_curso)) && c.schoolId !== undefined && c.schoolId !== null;
  const meta = [c.escola, c.categoria].filter(Boolean).join(' · ');
  const reativar = () => clicar(`#dashCoursesContainer [data-reactivate-course="${c.id_curso}"][data-reactivate-school="${c.schoolId}"]`);
  return (
    <article className="cons-curso">
      <div className="cons-curso__banner">
        {imagem ? <img src={imagem} alt="" loading="lazy" /> : <span>CONSISTEM</span>}
      </div>
      <div className="cons-curso__corpo">
        <div className="cons-curso__situacao">
          <Chip tom={concluido ? 'positivo' : 'neutro'}>{concluido ? 'Concluído' : 'Em andamento'}</Chip>
          <Chip tom={sincronizando ? 'neutro' : bloqueado ? 'negativo' : 'positivo'}>{sincronizando ? 'Sincronizando…' : c.statusMatricula === 'expirado' ? 'Expirado' : bloqueado ? 'Bloqueado' : 'Ativo'}</Chip>
          {turma && <span className="cons-curso__turma">Turma: {turma}</span>}
        </div>
        <h3 className="cons-curso__titulo">{c.titulo_curso}</h3>
        {meta && <p className="cons-curso__meta">{meta}</p>}
        <div className="cons-curso__progresso">
          <div className="cons-curso__progresso-linha">
            <span>{concluido ? 'Progresso concluído' : `Progresso (Módulo ${Math.ceil(p / 25)} de 4)`}</span>
            <strong>{c.percentualFormatado || `${p}%`}</strong>
          </div>
          <div className="cons-trilha"><span className={concluido ? 'is-ok' : ''} style={{ width: `${p}%` }} /></div>
        </div>
        <div className="cons-curso__acoes">
          {concluido && certificado && <a className="cons-btn cons-btn--contorno cons-btn--sm" href={certificado} target="_blank" rel="noopener noreferrer">Ver certificado</a>}
          {!concluido && <a className="cons-btn cons-btn--coral cons-btn--sm" href={acesso} target="_blank" rel="noopener noreferrer">Continuar curso</a>}
          {podeReativar && <button type="button" className="cons-btn cons-btn--tracejado" onClick={reativar}>{bloqueado ? 'Reativar acesso' : 'Liberar acesso'}</button>}
        </div>
      </div>
    </article>
  );
}

export default function ConsultaAluno() {
  const [email, setEmail] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [dados, setDados] = useState(null);
  const [ordem, setOrdem] = useState('recentes');

  useEffect(() => {
    const dado = (e) => setDados(e.detail);
    const carga = (e) => setCarregando(Boolean(e.detail));
    const falha = (e) => setErro(e.detail || '');
    window.addEventListener('consulta:dados', dado);
    window.addEventListener('consulta:carregando', carga);
    window.addEventListener('consulta:erro', falha);
    return () => {
      window.removeEventListener('consulta:dados', dado);
      window.removeEventListener('consulta:carregando', carga);
      window.removeEventListener('consulta:erro', falha);
    };
  }, []);

  const cursos = useMemo(() => ordenar(dados?.cursos || [], ordem), [dados, ordem]);

  function buscar(e) {
    e.preventDefault();
    const valor = email.trim();
    if (!valor) { setErro('Por favor, insira um e-mail.'); return; }
    if (!EMAIL.test(valor)) { setErro('Por favor, insira um e-mail valido.'); return; }
    setErro('');
    document.getElementById('emailInput').value = valor;
    document.getElementById('searchForm').dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
  }

  const nome = dados?.nome || 'Aluno';
  const partes = nome.trim().split(/\s+/);
  const iniciais = (partes.length > 1 ? `${partes[0][0]}${partes[partes.length - 1][0]}` : partes[0].slice(0, 2)).toUpperCase();
  const total = Number(dados?.totalCursos || 0);
  const concluidos = Number(dados?.cursosConcluidos || 0);
  const andamento = Math.max(0, total - concluidos);
  const bloqueados = Number(dados?.totalBloqueados || 0);
  const avatar = https(dados?.avatar);
  const progresso = pct(dados?.progressoGeral);
  const rotuloMatricula = bloqueados > 0 && bloqueados >= total && total > 0 ? 'Matrícula bloqueada' : bloqueados > 0 ? `${bloqueados} curso(s) bloqueado(s)` : 'Matrícula ativa';
  const alerta = bloqueados > 0;
  const grafico = (dados?.cursos || []).slice(-6);
  const atualizado = dados ? new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';

  return (
    <div className="cons">
      <form className="cons-card cons-busca" onSubmit={buscar} noValidate>
        <label className="cons-campo">
          <Icon name="search" size={16} />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="aluno@exemplo.com" autoComplete="email" disabled={carregando} aria-label="E-mail do aluno" />
        </label>
        <button type="button" className="cons-btn cons-btn--contorno" onClick={() => clicar('#historyBtn')}>Histórico Recente</button>
        <button type="submit" className="cons-btn cons-btn--coral" disabled={carregando}>{carregando ? 'Buscando…' : 'Buscar Aluno'}</button>
      </form>
      {erro && <p className="cons-erro" role="alert">{erro}</p>}

      {dados && (
        <>
          <section className="cons-card cons-perfil">
            <div className="cons-avatar">{avatar ? <img src={avatar} alt={nome} /> : iniciais}</div>
            <div className="cons-identificacao">
              <h2 className="cons-nome">{nome}</h2>
              <p className="cons-email">{dados.email}</p>
              <div className="cons-chips">
                <Chip tom={alerta ? 'negativo' : 'positivo'}>{rotuloMatricula}</Chip>
                {dados.emailConfirmado && <Chip tom="contorno"><Icon name="check" size={12} /> E-mail verificado</Chip>}
              </div>
            </div>
            <span className="cons-divisor" aria-hidden="true" />
            <div className="cons-meta">
              <div><span className="cons-meta__rotulo">ESCOLA(S)</span><span className="cons-meta__valor">{dados.escola || 'Escola Principal'}</span></div>
              <div className="cons-meta__datas">
                {dados.dataCadastro && <div><span className="cons-meta__rotulo">MEMBRO DESDE</span><span className="cons-meta__valor">{dados.dataCadastro}</span></div>}
                <div><span className="cons-meta__rotulo">ÚLTIMO ACESSO</span><span className="cons-meta__valor">{dados.ultimoAcesso || 'Nunca acessou'}</span></div>
              </div>
            </div>
            <button type="button" className="cons-btn cons-btn--escuro" onClick={() => clicar('#studentReportBtn')}>Relatório do Aluno</button>
          </section>

          <section className="cons-kpis" aria-label="Indicadores">
            <Kpi rotulo="INSCRIÇÕES" valor={total} sub={andamento > 0 ? `+${andamento} até mais` : 'Todos concluídos'} icone={<Icon name="book" size={20} />} />
            <Kpi escuro rotulo="DESEMPENHO" valor={`${progresso}%`} sub="Média geral" icone={<IconeTendencia />} />
            <Kpi rotulo="CONCLUSÕES" valor={`${concluidos} ${concluidos === 1 ? 'curso' : 'cursos'}`} sub="Aproveitamento 100%" icone={<Icon name="check" size={20} />} />
            <Kpi rotulo="TITULAÇÕES" valor={Number(dados.totalCertificados || 0)} sub="emitidos · ICP-Brasil" icone={<IconePremio />} />
            <Kpi rotulo="GAMIFICAÇÃO" valor={Number(dados.gamificacao?.pontos || 0)} sub={`${dados.gamificacao?.nivel || 'Iniciante'} + ${dados.gamificacao?.moedas || 0} moedas`} icone={<IconeEstrela />} />
          </section>

          <div className="cons-linha">
            <section className="cons-card cons-progresso">
              <header className="cons-cabecalho">
                <h2>Cursos e progresso</h2>
                <span>{total} inscrições · {concluidos} {concluidos === 1 ? 'concluída' : 'concluídas'} · {andamento} em andamento</span>
              </header>
              <div className="cons-grafico">
                {grafico.map((c, i) => {
                  const p = pct(c.percentual);
                  const ult = c.ultimoAcesso || c.ultimo_acesso;
                  return (
                    <div className="cons-coluna" key={`${c.id_curso}-${i}`}>
                      <strong>{p}%</strong>
                      <span className={`cons-barra${p >= 100 ? ' is-ok' : p === 0 ? ' is-zero' : ''}`} style={{ height: Math.max(6, Math.round(p * 1.2)) }} />
                      <span className="cons-coluna__nome">{c.titulo_curso}</span>
                      {ult && <span className="cons-coluna__acesso">Último acesso: {ult}</span>}
                    </div>
                  );
                })}
              </div>
              <footer className="cons-rodape">
                <Chip tom="neutro"><Icon name="check" size={12} /> Dados da Hotscool</Chip>
                <span>Atualizado em {atualizado}</span>
              </footer>
            </section>

            <section className="cons-card cons-registro">
              <h2>Registro & Governança</h2>
              <div className="cons-registro__linha"><span>Status na Hotscool</span><Chip tom={alerta ? 'negativo' : 'positivo'}>{alerta ? 'Atenção' : (dados.status || 'Ativo')}</Chip></div>
              <div className="cons-registro__linha"><span>Identificador do Aluno</span><strong>{dados.id ? `#${dados.id}` : '-'}</strong></div>
              <div className="cons-registro__linha"><span>Código externo / ERP</span><strong>{dados.codigoExterno || 'Não informado'}</strong></div>
              <button type="button" className="cons-btn cons-btn--coral cons-btn--cheio" onClick={() => clicar('#enrollNewCourseBtn')}><Icon name="plus" size={16} /> Matricular com Novo Curso</button>
            </section>
          </div>

          <div className="cons-ordem">
            <label className="cons-seletor">
              <span className="sr-only">Ordenar cursos por</span>
              <select value={ordem} onChange={(e) => setOrdem(e.target.value)}>
                {ORDENS.map(([v, r]) => <option key={v} value={v}>{r}</option>)}
              </select>
              <Icon name="chevron-down" size={16} />
            </label>
          </div>

          <div className="cons-cursos">
            {cursos.length ? cursos.map((c, i) => <CartaoCurso key={`${c.id_curso}-${i}`} c={c} />) : <p className="cons-vazio">Nenhum curso matriculado para este aluno.</p>}
          </div>
        </>
      )}
    </div>
  );
}
