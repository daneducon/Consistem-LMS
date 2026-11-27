# CLAUDE.md — Consistem LMS

Contexto para qualquer sessão de trabalho neste projeto.

## Regra que vale sobre tudo

O repositório `gustavoreif-consistem/ds-consistem` é a única fonte de todo material visual: cores, tipografia, logo, ícones, componentes, acessibilidade e layout. Nada visual nasce localmente. Se algo não existe no DS, sinalizar ao usuário antes de decidir.

Leitura obrigatória antes de qualquer tela ou componente visual:
- `CLAUDE.md` e `docs/CLAUDE.md` do DS (regras de leitura e de geração).
- `portal-ds/README.md` (livro de marca: cor, tipografia, espaço, forma, movimento).
- `portal-ds/components/<Componente>/README.md` do componente que for usado.
- `docs/uso/acessibilidade.md` e `docs/uso/semantica-html.md`.
- `docs/divergencias-brandbook.md` (onde o DS do site vence o brandbook).

## Fluxo de trabalho (obrigatório)

1. Desenhar a tela no Figma (arquivo "Consistem LMS - Telas", fileKey `5ifWMNcApkuVbEFpY1q2kJ`), usando componentes, Text Styles e variáveis do DS.
2. O usuário valida no Figma.
3. Só depois de aprovado: código e deploy de produção.
4. Após validação, apagar a versão antiga da tela no Figma.

Não fazer deploy de mudança visual sem aprovação no Figma. Mudança sem efeito visual (bug, API) segue o fluxo normal.

## Tokens e valores

- Cor: só papéis semânticos (`text-default`, `surface-default`, `accent-highlight`...). Nunca hex, `rgba` ou primitivo (`grafite-500`) em componente ou tela.
- Coral como texto é `text-accent`. Borda de campo é `border-control`. Texto secundário é `text-secondary`, nunca `opacity`.
- Títulos são sempre Regular (400). Peso 600 só para ênfase pontual em texto corrido.
- Espaço, raio e tamanho de texto só nas escalas do DS. Nada fora delas.
- Ícones: primeiro o conjunto `Icon` do DS (28 nomes de `IconName`). O que não estiver nele vem do `lucide-react`, com `strokeWidth={1.75}`, tamanho 16 junto a texto, 20 em campos e 24 isolado, `currentColor` (regra do guia `pacote/INSTALAR.md` do DS). Sem emoji e sem outras bibliotecas de ícones.
- Logo: símbolo ou lockup oficial de `@consistem/portal-ds/assets/Logos`. Não recriar o nome em fonte.

## Acessibilidade

- Texto de corpo com contraste mínimo 4,5:1; texto grande e controles, 3:1.
- Foco visível por teclado (`:focus-visible`, anel `focus-ring`).
- Alvo de toque mínimo 44×44 (`target-min`).
- Cor nunca é o único sinal: erro tem texto ligado ao campo.
- Movimento reduzido respeitado; conteúdo que troca sozinho tem pausa.
- Não-conformidade aceita conhecida: botão coral com rótulo branco (3,87:1). Está registrada no DS.

## Semântica HTML

- Tag pela posição no documento, nunca pelo tamanho do texto.
- Um `<h1>` por página; sem saltos de nível.
- `<main>` único; `<nav>` com `aria-label` distinto.
- `<a>` para ir a outro lugar, `<button>` para executar ação.

## Componentes

- Nome e props são contrato: usar exatamente os do `index.d.ts` do DS.
- Componente novo nasce no DS (`portal-ds/`), nunca no projeto. Ver `docs/componente-novo.md`.
- Hoje o LMS é HTML e JavaScript puro. Os componentes React do DS estão no pacote `@consistem/portal-ds`, instalado na versão exata registrada em `package.json`.

## Documentos do projeto

- `DESIGN.md`: resumo do DS aplicado ao LMS.
- `figma/README.md`: arquivos Figma e regras de uso.
- `docs/definition-of-done.md`: critérios de pronto para tela e para código.

## Cores (códigos exatos, de `portal-ds/tokens.json`)

| Papel | Token | Código |
|---|---|---|
| Grafite (texto, seção escura) | `text-default` / `surface-inverse` | `#2e2e30` |
| Branco | `surface-default` / `text-inverse` | `#ffffff` |
| Fundo de seção clara | `surface-alt` | `#f5f5f5` |
| Coral (CTA, destaque) | `accent-highlight` | `#df5241` |
| Coral como texto | `text-accent` | `#cb4b3b` |
| Coral hover | `accent-highlight-hover` | `#cb4b3b` |
| Coral active | `accent-highlight-active` | `#9e3a2e` |
| Coral suave (fundo de tag) | `accent-soft` | `#fceeec` |
| Amarelo (só sobre grafite) | `accent-warm` | `#ebaf2d` |
| Borda decorativa | `border` | `#eaeaea` |
| Borda de campo | `border-control` | `#737374` |
| Texto secundário | `text-secondary` | `rgba(46,46,48,0.7)` |
| Sucesso | `feedback-positive` | `#1e7a45` |
| Erro | `feedback-negative` | `#c4432e` |
| Erro suave | `feedback-negative-soft` | `#f5c9c4` |
| Aviso | `feedback-warning` | `#956a0e` |
| Informação | `feedback-informative` | `#2e6b8e` |
| Anel de foco | `focus-ring` | `#2e2e30` |
