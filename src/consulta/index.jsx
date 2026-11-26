// Ponto de entrada da Consulta do aluno em React (substitui a interface antiga da aba).
import { createRoot } from 'react-dom/client';
import ConsultaAluno from './ConsultaAluno.jsx';
import './consulta.css';

const raiz = document.getElementById('consultaRoot');
if (raiz) createRoot(raiz).render(<ConsultaAluno />);
