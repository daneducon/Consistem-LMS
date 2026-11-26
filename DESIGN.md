---
name: Consistem Design System
description: Design system do LMS da Consistem. Segue o Brand System Consistem (consistem-brand-os.vercel.app). É a lei visual de todas as telas, componentes, ícones e cores.
colors:
  # Superfícies
  surface-inverse: '#2e2e30'         # grafite: seções escuras, Navbar, rodapé, card de destaque
  surface-inverse-hover: '#2a2a2c'
  surface-default: '#f5f5f5'         # fundo da página e de seções claras (valor a confirmar no token de origem)
  surface-alt: '#ffffff'             # cards e faixas (valor a confirmar no token de origem)
  border: '#eaeaea'                  # divisores e moldura de card; nunca em campo de formulário
  border-control: '#77777b'          # borda de campo de formulário, para atingir 3:1 (valor a confirmar)
  # Texto
  text-default: '#2e2e30'
  text-inverse: '#ffffff'
  text-secondary: 'rgba(46,46,48,0.70)'
  text-inverse-secondary: 'rgba(255,255,255,0.70)'
  text-muted: 'rgba(46,46,48,0.40)'  # só para estado desabilitado
  text-accent: '#cb4b3b'             # coral como TEXTO sobre fundo claro (4,56:1)
  # Coral (ação e destaque)
  accent-highlight: '#df5241'        # fundo de CTA principal, indicadores ativos, links "Saiba mais"
  accent-highlight-hover: '#cb4b3b'
  accent-warm: '#ebaf2d'             # amarelo: só sobre surface-inverse
  accent-warm-hover: '#e9a616'
  accent-warm-subtle: '#fcf5e5'
  # Feedback
  feedback-negative: '#c4432e'       # erro de campo; sempre com texto ou ícone
  feedback-negative-soft: '#fceeec'  # fundo de aviso de erro
  feedback-positive: '#1e7a45'       # sucesso e checks; sempre com texto ou ícone
  feedback-positive-soft: '#eaf7f0'
  focus-ring: '#2e2e30'              # anel de foco sobre superfície clara
  focus-ring-contrast: '#ffffff'     # anel de foco sobre superfície escura
# Estilos de texto. Família única: DM Sans. Todo título é Regular (400).
typography:
  Headings/heading-xl:    # H2 de seção: 40/44, tracking -2%
    fontFamily: DM Sans
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: -0.8px
  Headings/heading-lg:    # bloco secundário: 32/38.4
    fontFamily: DM Sans
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 38.4px
    letterSpacing: -0.64px
  Headings/heading-md:    # título de card: 24, 130%
    fontFamily: DM Sans
    fontSize: 24px
    fontWeight: '400'
    lineHeight: 130%
    letterSpacing: 0
  Headings/heading-sm:    # título de item: 20/24
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0
  Body/lead:              # subtítulo de seção: 20/24, tracking -2%
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.4px
  Body/body:              # texto corrido, descrições, botões: 16, 130%
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 130%
    letterSpacing: 0
  Body/body-strong:       # ênfase pontual em texto corrido e rótulos de navegação
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 130%
    letterSpacing: 0
  Body/caption:           # resumos, itens de menu, metadados: 14
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 130%
    letterSpacing: 0
  Labels/label:           # meta curta, tags, contadores: 12 semibold
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 130%
    letterSpacing: 0
  Labels/label-regular:   # links de rodapé, breadcrumb
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 130%
    letterSpacing: -0.24px
  Labels/overline:        # caixa-alta, só em etiquetas curtas e sobre escuro: 12 bold, 3px
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 130%
    letterSpacing: 3px
    textCase: UPPER
rounded:
  sm: 2px
  xs: 4px
  DEFAULT: 8px        # botões, campos, tags, Navbar
  md: 12px            # hero de foto, depoimentos
  lg: 16px            # cards e imagens de card
  xl: 24px            # seções escuras, rodapé, cartão de KPIs, banners
  full: 9999px        # pílulas, chips, paginação
spacing:  # escala única (px). Nada fora dela em componente ou tela.
  space-0: 0px
  space-2: 2px
  space-4: 4px
  space-6: 6px
  space-8: 8px
  space-12: 12px
  space-16: 16px
  space-20: 20px
  space-24: 24px
  space-32: 32px
  space-40: 40px
  space-48: 48px
  space-56: 56px
  space-64: 64px
  space-80: 80px
  space-96: 96px
  space-112: 112px
  space-128: 128px
  space-160: 160px
  space-192: 192px
  space-256: 256px
  gutter-desktop: 24px
  page-margin-mobile: 16px
  page-margin-tablet: 24px
  page-margin-desktop: 40px
  control-xs: 36px
  control-sm: 40px
  control-md: 48px
  control-lg: 56px
  icon-sm: 16px
  icon-md: 20px
  icon-lg: 24px
  icon-xl: 32px
  target-min: 44px
---

## Brand & Style

O design system organiza a experiência operacional do ecossistema **Consistem**. A estética une sobriedade institucional e geometria precisa: superfícies claras e grafite com alto contraste, espaço que deixa a interface respirar e **um acento de cada vez**.

- **Audiência:** gestores operacionais, C-Levels, analistas e usuários do ERP. A interface reduz a fricção em fluxos complexos.
- **Personalidade:** autoridade técnica somada à capacidade prática de resolver problemas.
- **Regra de ouro:** grafite e branco fazem quase tudo; coral marca a ação e o destaque; amarelo só aparece sobre grafite.
- **Fonte da verdade:** este documento segue o Brand System Consistem (consistem-brand-os.vercel.app). Quando algo aqui não bater com ele, vale o Brand System.

## Colors

- **Grafite (`surface-inverse` / `text-default`, #2e2e30):** estrutura, títulos, texto corrido e seções escuras.
- **Coral (`accent-highlight`, #df5241):** fundo de CTA principal, indicadores ativos, bolinha de eyebrow, sublinhados e links "Saiba mais". **Como texto, o coral é sempre `text-accent` (#cb4b3b)**, nunca `accent-highlight`.
- **Amarelo (`accent-warm`, #ebaf2d):** só sobre `surface-inverse` (cartão escuro, aba ativa de fundo escuro, chips de ícone).
- **Superfícies:** fundo da página e de seções claras em `surface-default`; cards, faixas e notícias em `surface-alt`; seções escuras, Navbar e rodapé em `surface-inverse`.
- **Texto:** `text-default` em claro, `text-inverse` em escuro. Apoio (subtítulos, descrições, metadados): `text-secondary` em claro e `text-inverse-secondary` em escuro. **Nunca use `opacity` em texto**: o tom secundário vem do token de cor. `text-muted` é só para estado desabilitado.
- **Bordas:** divisores e moldura de card usam `border`. Campo de formulário usa `border-control`, porque `border` não atinge 3:1.
- **Feedback:** `feedback-negative` para erro de campo; `feedback-positive` para sucesso e checks. Sempre acompanhados de texto ou ícone. Fundo de aviso de erro: `feedback-negative-soft`.
- **Transparências** (sobre foto ou escuro): `surface-glass` com `blur-glass`. Véu de modal e gaveta: `scrim`.
- **Estados:** hover de coral vai para `accent-highlight-hover`; grafite vai para `surface-inverse-hover`; amarelo vai para `accent-warm-hover`.

### Contraste (WCAG 2.2 AA)

- Texto de corpo: mínimo **4,5:1**. Texto grande (≥24px, ou ≥18,66px em bold): **3:1**.
- Controle que é o próprio identificador, indicador de estado e anel de foco: **3:1** contra o adjacente.
- Estados `disabled`: isentos.
- Não passam como texto: `text-muted` sobre `surface-default` (2,29:1), `accent-highlight` como texto (3,87:1) e amarelo como texto sobre claro.
- **Não-conformidade aceita:** o rótulo branco sobre `accent-highlight` mede 3,87:1. Botão coral em SM, MD e LG fica abaixo de AA. A alternativa medida é `accent-highlight-hover` (4,56:1) como fundo padrão. Decisão pendente do DS: registrar com dono e data antes de qualquer mudança.
- **Abertos (sem decisão):** `text-accent` sobre `surface-alt` (4,18:1); botão amarelo em Active (3,94:1); botão outlined coral em Hover/Focus (4,03:1) e Active (3,53:1).

## Typography

A família é **DM Sans** para tudo. DM Mono só no eyebrow. Nenhuma outra fonte: botões e campos herdam a DM Sans.

- **Todo título é Regular (400)**: seção, card, item, FAQ, rodapé, CTA e negrito vindo do conteúdo dentro de um título. A hierarquia vem do tamanho. Peso maior fica para rótulos e estados, nunca para título.
- **Hierarquia:** H2 de seção `heading-xl` (40/44); bloco secundário `heading-lg` (32); card `heading-md` (24); item `heading-sm` (20); subtítulo de seção `lead` (20/24, `text-secondary`).
- **Corpo:** `body` (16/130%); `caption` (14) para resumos e metadados; `label` (12 semibold) para rótulos.
- **Caixa-alta:** só em etiquetas curtas (`overline`, categoria, selo). Não use em títulos nem em parágrafos.
- **Alinhamento:** à esquerda. Evite parágrafo longo centralizado ou justificado.
- **Grafia da marca:** sempre **Consistem** (inicial maiúscula). Nunca CONSISTEM.
- **Números de destaque (KPI):** seguem a escala de títulos e são Regular. Peso 600 ou 700 nos valores de KPI é desvio do Brand System (ver Pendências).

## Layout & Spacing

- **Escala de espaço:** 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 256. Nada fora dela.
- **Ritmo:** 64 entre o cabeçalho de seção e o conteúdo; 48 entre colunas; 24 dentro de card e entre título e subtítulo; 16 entre controles; 8 em grupos pequenos.
- **Página:** seções como cartões, com 8px de recuo e de gap entre elas. Conteúdo em largura máxima de 1440px, centralizado.
- **Grade:** 4 colunas com gap 12 (produtos); 3 colunas com gap 24–48 (cards); 2 colunas para destaque + lista.
- **Respiro:** evitar telas sufocadas. Remover elemento decorativo sem função estrutural.
- **Cards por linha:** 2 a 3 cards principais por linha visual no desktop.
- **Breakpoints (Brand System):** `bp-sm` 640 (coluna única), `bp-md` 768 (grade de 3–4 colunas vira 2), `bp-lg` 1024 (Navbar completa vira barra com gaveta). Margem de página: 16 no mobile, 24 no tablet, 40 no desktop. Gutter mínimo de 16.

## Elevation, Depth & Shapes

- **Cards claros não têm sombra.** A separação vem de `surface-alt` ou `border`.
- **Raios:** 8 para botões, campos, tags e Navbar; 12 para hero de foto e depoimentos; 16 para cards; 24 para seções escuras, rodapé, cartão de KPI e banners; full para pílulas e chips.
- **Sombras (só quando há algo flutuando):** `shadow-float` em selos sobre foto; `shadow-overlay` em painéis e menus flutuantes; `shadow-media` na foto de composição; `shadow-inner-hairline` em depoimento sobre foto.
- **Fotos com texto por cima** levam gradiente de proteção de transparente a `surface-inverse`.
- **Imagens:** evitar enquadrar em caixas com fundo carregado. Use recorte PNG ou SVG que se integre ao fundo. Enquanto não houver imagem real, use um placeholder neutro rotulado.

## Iconography

- **Um conjunto só (`Icon`):** grade 24, traço **1,75px**, sem preenchimento, pontas arredondadas, cor `currentColor` (herda a cor do texto ao redor).
- **Tamanhos:** 16 junto a texto; 20 em campos e botões XL; 24 isolado; 32 em destaque.
- **Acento:** o ícone utilitário não tem cor própria. Cor de marca em ícone aparece só em pictogramas de categoria, que são assets do Figma e não se redesenham.
- **Proibido:** emoji e ícones de outras bibliotecas. Um ícone novo segue a mesma grade e o mesmo traço.
- **Ícones de área e de redes sociais:** assets exportados do Figma, também em `currentColor`.
- **Clara:** sempre o ícone oficial (estrela com oito pontos), sem redesenho.

### Ícones em botões

- **Ícone à esquerda:** quando ajuda a reconhecer a ação (`+ Criar produto`, `Baixar arquivo`).
- **Ícone à direita:** quando indica direção ou próximo passo (`Próximo →`, `Abrir no app ↗`). Retorno usa seta à esquerda (`← Voltar`).
- **Sem ícone:** em botões simples e óbvios (`Entrar`, `Cadastrar`).
- **Nunca dois ícones** no mesmo botão. Ícone e texto formam um grupo único e centralizado.

## Components & States

- **Botões:** começam por verbo, em caixa de frase ("Solicitar demonstração", "Gerar PDF"). Alturas `control-xs/sm/md/lg` (36/40/48/56). Variantes: Coral (fundo `accent-highlight`), Amarelo (só sobre `surface-inverse`), Outlined e Glass.
- **Hover:** botão escurece um degrau; card claro ganha `border-hover`; link ganha sublinhado.
- **Foco de teclado:** anel sólido de 2px `focus-ring`, com 2px de folga, só em `:focus-visible`. Sobre escuro, `focus-ring-contrast`. Todo controle interativo tem foco visível. O anel precisa de 3:1 contra o fundo; mudança sutil de cor não basta.
- **Active:** mais um degrau de escala. **Disabled:** borda de fundo e texto em `text-muted`. **Carregando:** spinner no lugar do rótulo.
- **Erro de campo:** borda `feedback-negative` e **mensagem de texto** ligada ao campo por `aria-describedby`. Borda vermelha sozinha não basta.
- **Formulários:** rótulo visível acima do campo; obrigatório marcado; erro em texto.
- **Alvo de toque:** mínimo 24×24 (WCAG). O DS adota 44×44 (`target-min`), com área clicável ampliada quando o desenho é menor. Alvos adjacentes com 8px de separação.
- **Cor nunca é o único sinal:** todo estado tem forma, ícone, texto ou posição. Link no corpo de texto tem sublinhado.
- **Navegação ativa:** grafite em SemiBold, com `aria-current`; em `SubNav`, sublinhado coral.

## Motion

- Cor e borda: `duration-fast` com `ease-standard`. Accordion, abas e troca de slide: `duration-base`. Gaveta e painéis: `duration-slow`.
- **Movimento reduzido:** com `prefers-reduced-motion`, nada se move sozinho. Transições ficam instantâneas e nenhum slider troca sozinho.
- **Conteúdo que troca sozinho** (carrosséis, abas automáticas) tem pausa pelo teclado, como primeiro item da ordem de Tab.
- **Nada pisca mais de 3 vezes por segundo.** Nada expira sozinho sem aviso e sem forma de estender.

## UX Writing & Communication Guidelines

A comunicação é **clara, concisa, humana e orientada à solução**:

- **Português do Brasil, tratando o leitor por você.** Frases curtas e diretas. Sem exclamação e sem emoji.
- **Ação em primeiro lugar:** comece pelo objetivo ("Consulte sua fatura na área financeira").
- **Voz ativa e afirmativa:** "Redefina sua senha para acessar", não "A senha deve ser redefinida".
- **Caixa de frase** em títulos, botões e rótulos. Caixa-alta só em etiquetas.
- **Erros como orientação:** explique a causa na linguagem do usuário e mostre como resolver. Sem códigos técnicos ("Erro 409").
- **Placeholder sem dado real:** use **Lorem ipsum**. Nunca preencha com nome de pessoa, depoimento ou número que pareça real.

## Accessibility

Alvo: **WCAG 2.2 nível AA**.

- Contraste conforme a seção Colors.
- Foco visível por teclado em todo controle (2.4.7).
- Movimento reduzido e pausa de conteúdo automático (2.2.2 e 2.3.3).
- Redimensionar até 200% sem perda de conteúdo (1.4.4). Use unidades relativas, nunca altura fixa em container de texto.
- Accordion, abas, carrossel, menu e gaveta seguem os padrões WAI-ARIA.
- Nada de texto dentro de imagem, exceto o logotipo.

## Pendências

- **Tokens sem valor na fonte:** `surface-default`, `surface-alt`, `border-control` e `focus-ring` (o Brand System cita os nomes, não os hex). Confirmar com o arquivo de tokens antes de usar em produção.
- **Coral com texto branco:** `accent-highlight` com rótulo de 16px mede 3,87:1 e falha AA. Mantido por fidelidade ao protótipo; decisão do DS pendente.
- **Pesos nas telas do LMS:** há títulos e valores de KPI em Bold (700) e rótulos em Bold, e o Brand System pede Regular para títulos. Precisa de decisão de design antes de ajustar.
- **Breakpoints do código:** o CSS do projeto usa 1100px e 768px; o DS define 640/768/1024. Alinhar no código.
- **Ícones:** os ícones dos KPIs de Avaliações e Relatório por curso são reaproveitados e não representam o indicador. Substituir por ícones do conjunto.
