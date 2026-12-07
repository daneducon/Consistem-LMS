// Estados de carregamento: skeleton quando o layout é conhecido; spinner dentro do botão quando só a ação espera.
// Regra do Figma (Carregando · Fitts · Hick): contêiner com aria-busy, spinner com role="status", texto sempre presente.

// Troca o conteúdo do botão por spinner + rótulo. Devolve a função que restaura o botão.
export function setBusy(button, label = 'Carregando…') {
  if (!button) return () => {};
  const original = button.innerHTML;
  button.disabled = true;
  button.setAttribute('aria-busy', 'true');
  button.innerHTML = `<span class="btn-spinner" role="status"><span class="btn-spinner__ring" aria-hidden="true"></span><span>${label}</span></span>`;
  return () => {
    button.innerHTML = original;
    button.disabled = false;
    button.removeAttribute('aria-busy');
  };
}

const bar = (w, h, extra = '') => `<span class="skel skel-bar ${extra}" style="width:${w};height:${h}" aria-hidden="true"></span>`;

// Quatro cartões de indicador no formato final.
export function skeletonKpis(count = 4) {
  return Array.from({ length: count }, () => `
    <div class="avl-kpi skel-card" aria-hidden="true">
      ${bar('40px', '40px', 'skel-circle')}${bar('96px', '12px')}${bar('72px', '36px')}${bar('140px', '12px')}
    </div>`).join('');
}

// Cartões de gráfico: título e subtítulo reais ficam na tela final; aqui só o bloco do corpo.
export function skeletonCards(count = 5) {
  return Array.from({ length: count }, (_, i) => `
    <article class="avl-card${i === count - 1 ? ' avl-card--wide' : ''}" aria-hidden="true">
      ${bar('180px', '16px')}${bar('260px', '12px')}${bar('100%', i === count - 1 ? '160px' : '120px', 'skel-block')}
    </article>`).join('');
}

// Linhas de tabela: uma célula com barra por coluna.
export function skeletonRows(columns, rows = 4) {
  const widths = ['70%', '60%', '50%', '40%', '55%', '45%'];
  return Array.from({ length: rows }, () => `<tr class="skel-row" aria-hidden="true">${
    Array.from({ length: columns }, (_, c) => `<td>${bar(widths[c % widths.length], '14px')}</td>`).join('')
  }</tr>`).join('');
}

// Marca o contêiner como ocupado para leitor de tela e devolve a função que libera.
export function markBusy(container) {
  if (!container) return () => {};
  container.setAttribute('aria-busy', 'true');
  return () => container.removeAttribute('aria-busy');
}
