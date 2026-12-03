# Entregável 02 — Design System com Tailwind CSS

**Trilha React · Desenvolvimento de Interfaces Dinâmicas e Reativas (FRONTEND FAIXAS AZUIS) · Semana 09**

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4.21-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-38B2AC?logo=tailwindcss&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

---

## Sobre o entregável

Este projeto é uma **biblioteca de componentes reutilizáveis** construída com Tailwind CSS e uma **página-vitrine** que funciona como documentação viva do sistema. A ideia central é simples: um componente não espalha CSS pela aplicação — ele recebe **props** e decide sozinho qual conjunto de classes utilitárias aplicar.

Foram implementados cinco componentes em `src/components/ui/`:

| Componente | Papel no sistema |
| --- | --- |
| `Button` | Ações e chamadas principais, com 5 variantes e 3 tamanhos |
| `Badge` | Etiquetas de status, categoria e destaque |
| `Input` | Campo de texto com rótulo, dica e estado de erro acessível |
| `Card` | Superfície padrão de conteúdo, com rodapé e modo interativo |
| `Alert` | Mensagens de `success`, `error`, `warning` e `info`, com papel ARIA correto |

Além deles, `Header`, `Footer` e `ShowcaseSection` dão forma à vitrine. Todo o texto da interface está em português do Brasil.

Destaques da implementação:

- **Variantes via props** — `variant="danger"` em vez de uma classe CSS nova para cada botão.
- **Classes literais** — as variantes ficam em objetos (`VARIANTES`) com strings completas, para o Tailwind encontrar todas no build.
- **Acessibilidade de fábrica** — foco visível com `focus-visible:ring-2`, `aria-invalid` e `aria-describedby` no `Input`, `role="alert"`/`role="status"` no `Alert`, rótulo associado por `useId`.
- **Zero dependência externa** — sem fontes, ícones ou imagens de CDN; os ícones dos alerts são emoji e o favicon é um SVG local.

---

## Como rodar localmente

Pré-requisitos: **Node.js 18+** e npm.

```bash
# 1. instalar as dependências
npm install

# 2. rodar em modo de desenvolvimento (http://localhost:5173)
npm run dev

# 3. gerar o build de produção
npm run build

# 4. servir o build localmente para conferir o resultado
npm run preview
```

O build gera a pasta `dist/`, que é ignorada pelo Git.

---

## Estrutura de pastas

```txt
02-design-system-tailwind/
├── index.html                  # documento base (lang="pt-BR", favicon, título)
├── package.json
├── vite.config.js
├── tailwind.config.js          # configuração do Tailwind v3 (chave content)
├── postcss.config.js           # tailwindcss + autoprefixer
├── public/
│   └── favicon.svg             # "R" indigo desenhado em SVG
├── src/
│   ├── main.jsx                # ponto de entrada do React
│   ├── index.css               # diretivas do Tailwind + @layer base
│   ├── App.jsx                 # catálogo/demo do design system
│   ├── lib/
│   │   └── cn.js               # utilitário de composição de classes (clsx)
│   └── components/
│       ├── Header.jsx          # marca "Trilha React" + etiqueta do entregável
│       ├── Footer.jsx
│       ├── ShowcaseSection.jsx # seção com título, descrição e children
│       └── ui/
│           ├── Button.jsx
│           ├── Badge.jsx
│           ├── Input.jsx
│           ├── Card.jsx
│           └── Alert.jsx
└── README.md
```

---

## Configuração do Tailwind (v3)

A disciplina usa **Tailwind v3**, então o projeto é configurado pelos três arquivos clássicos — sem `@import "tailwindcss"` e sem plugin de Vite, que são sintaxe do v4.

### 1. `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { brand: { 50:'#eef2ff',100:'#e0e7ff',200:'#c7d2fe',300:'#a5b4fc',400:'#818cf8',500:'#6366f1',600:'#4f46e5',700:'#4338ca',800:'#3730a3',900:'#312e81' } },
      fontFamily: { sans: ['system-ui','-apple-system','Segoe UI','Roboto','Helvetica Neue','Arial','sans-serif'] },
      boxShadow: { card: '0 1px 2px 0 rgb(15 23 42 / 0.04), 0 8px 24px -12px rgb(15 23 42 / 0.12)' },
    },
  },
  plugins: [],
}
```

Aqui ficam os **design tokens** do sistema: a paleta `brand` (indigo/violeta), a pilha de fontes do sistema e a sombra `shadow-card` usada em todas as superfícies. `theme.extend` adiciona esses valores sem apagar os padrões do Tailwind.

### 2. `postcss.config.js`

```js
export default { plugins: { tailwindcss: {}, autoprefixer: {} } }
```

O Tailwind roda como plugin de PostCSS (gerando os utilitários) e o Autoprefixer adiciona os prefixos de navegador que ainda são necessários. O Vite lê esse arquivo automaticamente.

### 3. `src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }

  body {
    @apply bg-slate-50 text-slate-800 antialiased;
  }
}
```

As três diretivas são o ponto de injeção do Tailwind: `base` (reset + preflight), `components` e `utilities`. O `@layer base` ajusta o documento inteiro — fundo `slate-50`, texto `slate-800` e `antialiased` — sem que cada página repita isso.

### Por que `content` precisa apontar para `src`

O Tailwind **não gera CSS a partir de JavaScript**: no build ele lê os arquivos listados em `content` e procura, no texto bruto, quais classes utilitárias aparecem escritas. Cada padrão encontrado vira uma regra no arquivo CSS final; o que não é encontrado não é gerado.

Se `content` apontasse apenas para `./index.html`, nenhuma classe usada dentro dos `.jsx` seria encontrada — a página compilaria sem erro e apareceria **sem estilo nenhum**, o que é um dos bugs mais confusos de se diagnosticar. Por isso o padrão inclui `./src/**/*.{js,jsx}`: todo componente novo já é varrido automaticamente.

---

## API dos componentes

Todos os componentes de UI aceitam `className` para ajustes pontuais de layout e repassam o restante dos atributos ao elemento raiz (`...rest`). A união de classes é feita pelo utilitário `cn`, em `src/lib/cn.js`:

```js
import clsx from 'clsx'

export const cn = (...classes) => clsx(classes)
```

`clsx` ignora valores falsos (`false`, `null`, `undefined`, `''`), então dá para escrever `cn(BASE, variante, fullWidth && 'w-full')` sem quebrar a string final.

### `Button`

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost' \| 'outline'` | `'primary'` | Aparência do botão; resolvida pelo mapa `VARIANTES` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Altura e tamanho da fonte |
| `fullWidth` | `boolean` | `false` | Ocupa 100% da largura do contêiner |
| `disabled` | `boolean` | `false` | Desabilita e aplica opacidade + cursor de bloqueio |
| `type` | `string` | `'button'` | Evita submit acidental dentro de formulários |
| `className` | `string` | — | Classes extras somadas às do componente |
| `...rest` | `object` | — | Qualquer outro atributo HTML de `<button>` (`onClick`, `aria-*` etc.) |
| `children` | `ReactNode` | — | Conteúdo do botão |

### `Badge`

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `variant` | `'neutral' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'brand'` | `'neutral'` | Cor de fundo, texto e anel |
| `size` | `'sm' \| 'md'` | `'md'` | `sm` para tabelas/listas densas, `md` para uso geral |
| `dot` | `boolean` | `false` | Mostra uma bolinha colorida antes do texto |
| `className` | `string` | — | Classes extras |
| `children` | `ReactNode` | — | Texto da etiqueta |

### `Input`

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `label` | `string` | — | Rótulo; quando presente, é ligado ao campo por `htmlFor` |
| `id` | `string` | gerado com `useId()` | Identificador do campo |
| `hint` | `string` | — | Texto de apoio, ligado por `aria-describedby` |
| `erro` | `string \| null` | `null` | Mensagem de erro; aplica borda/anel vermelhos e `role="alert"` |
| `className` | `string` | — | Classes extras do `<input>` |
| `...rest` | `object` | — | `type`, `placeholder`, `value`, `onChange`, `defaultValue`, `autoComplete` etc. |
| `children` | — | — | Não recebe filhos (é um campo) |

Com `erro`, o componente aplica `border-red-500 focus:ring-red-500`, marca `aria-invalid="true"` e aponta `aria-describedby` para a mensagem, que é renderizada em `text-red-600` com `role="alert"`. Com `hint` e sem erro, o campo descreve a dica; com ambos, a mensagem de erro tem prioridade na descrição.

### `Card`

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `titulo` | `string` | — | Título renderizado como `<h3>` |
| `subtitulo` | `string` | — | Linha de apoio abaixo do título |
| `footer` | `ReactNode` | — | Rodapé separado por borda, fixado no fim do card |
| `interativo` | `boolean` | `false` | Hover com elevação, realce da borda e anel de foco |
| `className` | `string` | — | Classes extras |
| `children` | `ReactNode` | — | Conteúdo livre do card |

### `Alert`

| Prop | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `variant` | `'success' \| 'error' \| 'warning' \| 'info'` | `'info'` | Fundo, borda, ícone e cor de texto |
| `titulo` | `string` | — | Título em destaque |
| `onClose` | `() => void` | — | Quando informado, exibe o botão × com `aria-label="Fechar alerta"` |
| `className` | `string` | — | Classes extras |
| `children` | `ReactNode` | — | Corpo da mensagem |

O `role` é derivado da variante: `alert` para `error` e `warning` (mensagens que interrompem), `status` para `success` e `info` (mensagens informativas). O ícone é `aria-hidden`, porque o texto já comunica o sentido.

---

## Por que não montar classes dinamicamente

O erro clássico de quem começa com Tailwind é tentar montar a classe por interpolação:

```jsx
// NÃO funciona
<button className={`bg-${cor}-500 text-white`}>Salvar</button>
```

O Tailwind **não executa o JavaScript** do componente. Ele faz um *scan* textual dos arquivos listados em `content` e só gera as classes que aparecem como **strings literais completas**. No arquivo acima, o que ele encontra é `bg-`, um pedaço de template e `-500` — nada que corresponda a uma classe utilitária. Resultado: `bg-indigo-500`, `bg-red-500` ou qualquer outra cor simplesmente **nunca entram no CSS final**, e o botão fica sem fundo. O pior é que não há erro de build nem aviso no console: o componente renderiza, só que sem estilo.

A solução adotada aqui é o **mapa de variantes**: cada variante é uma chave de objeto cujo valor é a string completa de classes.

```jsx
const VARIANTES = {
  primary: 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700',
  danger: 'bg-red-600 text-white shadow-sm hover:bg-red-700',
}

<button className={cn(BASE, VARIANTES[variant])} />
```

Assim as classes `bg-indigo-600` e `bg-red-600` existem fisicamente no código-fonte e o Tailwind as inclui. A página só passa o **nome** da variante (`variant="danger"`), e a decisão de estilo continua dentro do componente. O `cn`/`clsx` entra na etapa seguinte: unir as classes base, a variante escolhida e eventuais ajustes de layout, ignorando os valores falsos.

O mesmo raciocínio vale para qualquer variação: em vez de `text-${tamanho}`, use um mapa `TAMANHOS = { sm: 'text-sm', md: 'text-base', lg: 'text-lg' }`. Se a combinação for realmente aberta (o usuário escolhe entre muitas cores), a resposta é `style={{ color }}` para o valor arbitrário ou uma `safelist` no `tailwind.config.js` — nunca a interpolação silenciosa.

---

## Parte 4 – Para Pensar

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

No entregável anterior eu escrevia CSS "de verdade": um arquivo por componente, classes com nome inventado por mim e a esperança de que ninguém mais usasse aquele nome. Ao migrar para Tailwind, a primeira mudança que senti foi de **fluxo de trabalho**. Antes, para ajustar um espaçamento, eu alternava entre o `.jsx` e o `.css`, procurava a classe, salvava e esperava o hot reload; agora o estilo está na mesma linha do elemento e o ciclo é um só. Também notei que parei de inventar nomes — `card-destaque`, `card-destaque-ativo`, `card-destaque-ativo-grande` — porque a combinação de utilitários já descreve a aparência. Para quem está começando, isso reduz bastante a carga mental: não existe "onde eu coloquei essa regra?", porque a regra está no componente.

A vantagem mais concreta, porém, é a **consistência**. Como o Tailwind trabalha com uma escala fechada (espaçamentos, cores, tamanhos de fonte), é difícil criar aquele valor solto de `13px` que aparece só uma vez no projeto. No meu `tailwind.config.js` eu centralizei a paleta `brand`, a fonte do sistema e a sombra `shadow-card`; a partir daí, todo mundo que precisa de um cartão usa a mesma sombra e todo mundo que precisa de destaque usa o mesmo indigo. Há também o argumento do **tamanho do CSS**: em CSS tradicional, cada componente novo soma regras ao arquivo global, então o CSS cresce O(n) com o número de componentes; com Tailwind, os utilitários são reaproveitados e o arquivo cresce O(1) — só o que é realmente usado entra no bundle, porque o *purge* remove o resto. E, como as classes são locais ao JSX, o problema de **colisão de nomes** simplesmente deixa de existir.

O outro lado da moeda aparece no dia a dia. O markup fica **verboso**: uma `<div>` de card pode ter dez classes, e reler esse trecho depois de uma semana exige atenção. A **curva de aprendizado** é real — eu precisei consultar a documentação várias vezes para saber se era `gap-2` ou `space-y-2`, `ring` ou `border` — e a **dependência do conteúdo literal** cobra o preço que discuti na seção anterior: qualquer classe condicional montada por interpolação desaparece silenciosamente. Estilos muito específicos, como uma animação com keyframes própria ou um seletor que depende de um irmão (`:has`, `+`), são desconfortáveis em utilitários e normalmente pedem `@layer` ou CSS à parte. Por fim, há uma **mistura de responsabilidades**: estrutura e aparência ficam no mesmo lugar, o que acelera o desenvolvimento mas pode poluir componentes grandes, e existe um **lock-in** razoável — trocar de framework de estilo depois significa reescrever todo o markup.

Para comparar de forma justa, vejo assim a mesma variação de botão nos dois mundos:

```css
/* Botao.module.css — CSS Modules */
.botao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  padding: 0.625rem 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  background-color: #4f46e5;
  color: #ffffff;
  transition: background-color 150ms ease;
}
.botao:hover { background-color: #4338ca; }
.botao:disabled { opacity: 0.5; cursor: not-allowed; }
```

```jsx
// Botao.jsx — mesma variação, com Tailwind
const VARIANTES = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

export default function Botao({ variant = 'primary', children }) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition',
        'focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50',
        VARIANTES[variant],
      )}
    >
      {children}
    </button>
  )
}
```

No CSS Modules, a variação "perigo" pediria uma segunda classe e um segundo bloco de regras; no Tailwind, ela é uma chave a mais no mapa. Em compensação, o markup do Tailwind é bem mais denso, enquanto o CSS Modules deixa o JSX limpo e o CSS legível. Nenhum dos dois é "o certo": o CSS Modules ganha quando os estilos são complexos, animados ou compartilhados entre componentes com muita customização; o Tailwind ganha quando o time precisa de velocidade, consistência visual e muitas variações pequenas sobre a mesma base — que é exatamente o caso de um design system.

**Quando eu escolheria cada um:** para um projeto novo, pequeno ou médio, com equipe alinhada e um design system como este, eu iria de Tailwind sem hesitar — a padronização e a velocidade compensam a verbosidade. Para uma base legada grande, com CSS já organizado, animações elaboradas e um time que não domina utilitários, eu manteria CSS Modules (ou CSS puro com uma convenção forte) e usaria Tailwind apenas em telas novas. E, no meio do caminho, o mais honesto é reconhecer que dá para combinar: Tailwind para o "grosso" do layout e do design system, `@layer components` ou módulos para o que for realmente específico.

---

## Checklist do enunciado

- [x] Biblioteca de componentes reutilizáveis: `Button`, `Badge`, `Input`, `Card` e `Alert`
- [x] Componentes estilizados com **Tailwind CSS v3** (sem CSS solto nos componentes)
- [x] Variações controladas por **props** (`variant`, `size`, `dot`, `interativo`, `erro`…)
- [x] `Alert` com as variantes `success`, `error` e `warning` (e `info` como bônus)
- [x] Página-vitrine com Hero, Button, Badge, Input, Card, Alert e Composição
- [x] Alert fechável usando `useState`
- [x] Layout responsivo com grid de 1 → 2 → 3 colunas
- [x] `tailwind.config.js` com `content` apontando para `./src/**/*.{js,jsx}`
- [x] `postcss.config.js` com `tailwindcss` e `autoprefixer`
- [x] `src/index.css` apenas com as diretivas do Tailwind e o `@layer base`
- [x] Variantes em mapas de objetos + `clsx` (`cn`), sem interpolação de classes
- [x] Acessibilidade: foco visível, `aria-invalid`, `aria-describedby`, `role` nos alerts
- [x] Textos da interface em português do Brasil
- [x] README com configuração do Tailwind, tabela de props e reflexão da Parte 4
- [x] Build de produção configurado (`npm run build` → `vite build`)

---

## Trilha de entregáveis

| Entregável | Repositório |
| --- | --- |
| 01 · Fundamentos de React | https://github.com/Luccaszzin/entregavel-01-fundamentos-react |
| 02 · Design System com Tailwind | https://github.com/Luccaszzin/entregavel-02-design-system-tailwind |
| 03 · Interatividade e useState | https://github.com/Luccaszzin/entregavel-03-interatividade-usestate |
| 04 · Lifting State Up e useEffect | https://github.com/Luccaszzin/entregavel-04-lifting-state-useeffect |
| 05 · React Router e SPA | https://github.com/Luccaszzin/entregavel-05-react-router-spa |
| 06 · Consumo de API Pública | https://github.com/Luccaszzin/entregavel-06-consumo-api-publica |
| 07 e 08 · Projeto Final | https://github.com/Luccaszzin/projeto-final-pokedex |

Deploy do projeto final: https://luccaszzin.github.io/projeto-final-pokedex/

---

Desenvolvido por **Lucas** ([@Luccaszzin](https://github.com/Luccaszzin)) como parte da Trilha React — FRONTEND FAIXAS AZUIS.
