import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import ShowcaseSection from './components/ShowcaseSection'
import Button from './components/ui/Button'
import Badge from './components/ui/Badge'
import Input from './components/ui/Input'
import Card from './components/ui/Card'
import Alert from './components/ui/Alert'

const VARIANTES_BOTAO = ['primary', 'secondary', 'danger', 'ghost', 'outline']

const ROTULOS_BOTAO = {
  primary: 'Primário',
  secondary: 'Secundário',
  danger: 'Perigo',
  ghost: 'Fantasma',
  outline: 'Contorno',
}

const VARIANTES_BADGE = [
  'neutral',
  'success',
  'warning',
  'danger',
  'info',
  'brand',
]

const ROTULOS_BADGE = {
  neutral: 'Neutro',
  success: 'Sucesso',
  warning: 'Atenção',
  danger: 'Erro',
  info: 'Info',
  brand: 'Marca',
}

const PRINCIPIOS = [
  {
    titulo: 'Variantes via props',
    texto:
      'Cada aparência é um valor de prop. O componente decide as classes, a página só escolhe o nome da variante.',
  },
  {
    titulo: 'Classes literais',
    texto:
      'Mapas de variantes mantêm as classes escritas por extenso, do jeito que o Tailwind consegue encontrar no build.',
  },
  {
    titulo: 'Acessibilidade de fábrica',
    texto:
      'Foco visível, aria-invalid, aria-describedby e role="alert" já vêm prontos em cada componente.',
  },
]

const irPara = (id) => {
  const alvo = document.getElementById(id)
  if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function App() {
  const [alertaVisivel, setAlertaVisivel] = useState(true)

  return (
    <>
      <Header />

      <main
        id="top"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
      >
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-10">
          <div className="max-w-3xl">
            <Badge variant="brand" size="sm" dot>
              Semana 09 · Design System
            </Badge>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Um design system pequeno, coerente e fácil de compor
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Cinco componentes — Button, Badge, Input, Card e Alert — estilizados
              apenas com utilitários do Tailwind. A regra é sempre a mesma: a
              aparência muda por <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.9em] text-indigo-700">props</code>,
              nunca por CSS solto na página. Assim a vitrine abaixo é, ao mesmo
              tempo, documentação e teste visual do sistema.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => irPara('button')}>
                Explorar componentes
              </Button>
              <Button size="lg" variant="outline" onClick={() => irPara('composicao')}>
                Ver composição
              </Button>
            </div>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {PRINCIPIOS.map((principio) => (
              <div
                key={principio.titulo}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <dt className="text-sm font-semibold text-slate-900">
                  {principio.titulo}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                  {principio.texto}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-14 space-y-16">
          <ShowcaseSection
            id="button"
            titulo="Button"
            descricao="Cinco variantes e três tamanhos. Foco visível, hover suave e estado desabilitado são herdados por todas elas."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VARIANTES_BOTAO.map((variante) => (
                <div
                  key={variante}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    variant=&quot;{variante}&quot;
                  </p>
                  <div className="mt-3">
                    <Button variant={variante}>
                      {ROTULOS_BOTAO[variante]}
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  size e disabled
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Button size="sm">Pequeno</Button>
                  <Button size="md">Médio</Button>
                  <Button size="lg">Grande</Button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Button disabled>Desabilitado</Button>
                  <Button variant="outline" disabled>
                    Desabilitado
                  </Button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  fullWidth
                </p>
                <div className="mt-3 space-y-3">
                  <Button fullWidth>Largura total</Button>
                  <Button variant="secondary" fullWidth>
                    Largura total
                  </Button>
                </div>
              </div>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            id="badge"
            titulo="Badge"
            descricao="Etiquetas compactas para status e categorias, com a opção de bolinha colorida e dois tamanhos."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VARIANTES_BADGE.map((variante) => (
                <div
                  key={variante}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    variant=&quot;{variante}&quot;
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Badge variant={variante}>{ROTULOS_BADGE[variante]}</Badge>
                    <Badge variant={variante} dot>
                      {ROTULOS_BADGE[variante]}
                    </Badge>
                    <Badge variant={variante} size="sm">
                      {ROTULOS_BADGE[variante]}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            id="input"
            titulo="Input"
            descricao="Campo de texto com rótulo associado, dica opcional e estado de erro acessível (aria-invalid, aria-describedby e role=&quot;alert&quot;)."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  normal
                </p>
                <div className="mt-3">
                  <Input
                    label="Nome completo"
                    placeholder="Lucas Silva"
                    autoComplete="name"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  com hint
                </p>
                <div className="mt-3">
                  <Input
                    label="E-mail"
                    type="email"
                    placeholder="voce@exemplo.com"
                    hint="Usaremos este endereço apenas para contato."
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  com erro
                </p>
                <div className="mt-3">
                  <Input
                    label="Senha"
                    type="password"
                    defaultValue="1234"
                    erro="A senha precisa ter pelo menos 8 caracteres."
                  />
                </div>
              </div>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            id="card"
            titulo="Card"
            descricao="Superfície padrão do sistema: título, subtítulo, conteúdo e rodapé. Com interativo, ganha elevação no hover."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Card
                titulo="Card padrão"
                subtitulo="A base visual usada em toda a trilha: fundo branco, borda suave e sombra discreta."
                footer={
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">
                      Atualizado há 2 dias
                    </span>
                    <Button variant="ghost" size="sm">
                      Detalhes
                    </Button>
                  </div>
                }
              >
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  O conteúdo entra como <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.9em] text-indigo-700">children</code>,
                  então o mesmo componente serve para textos, listas, formulários
                  e o que mais a página precisar.
                </p>
              </Card>

              <Card
                interativo
                titulo="Card interativo"
                subtitulo="Passa o mouse para ver a elevação e o realce da borda — o foco também fica visível pelo teclado."
                footer={
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="success" size="sm" dot>
                      Interativo
                    </Badge>
                    <Button variant="outline" size="sm">
                      Abrir
                    </Button>
                  </div>
                }
              >
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  O comportamento vem de uma única prop booleana. Nenhuma classe
                  extra foi escrita na página: o componente concentra a regra de
                  hover e transição.
                </p>
              </Card>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            id="alert"
            titulo="Alert"
            descricao="Quatro tons de mensagem, cada um com ícone, fundo, borda e papel ARIA próprios. O de sucesso pode ser fechado."
          >
            <div className="space-y-4">
              {alertaVisivel ? (
                <Alert
                  variant="success"
                  titulo="Cadastro concluído"
                  onClose={() => setAlertaVisivel(false)}
                >
                  Seus dados foram salvos e o e-mail de confirmação já está a
                  caminho.
                </Alert>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAlertaVisivel(true)}
                >
                  Mostrar o alerta de sucesso novamente
                </Button>
              )}

              <Alert variant="error" titulo="Não foi possível salvar">
                Verifique os campos destacados em vermelho e tente novamente.
              </Alert>

              <Alert variant="warning" titulo="Atenção com o prazo">
                A entrega vence em 17/12 — depois dessa data o envio é bloqueado.
              </Alert>

              <Alert variant="info" titulo="Dica">
                Todos os componentes aceitam <code className="rounded bg-white/60 px-1.5 py-0.5 text-[0.9em]">className</code> para
                ajustes pontuais de layout, sem alterar a aparência base.
              </Alert>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            id="composicao"
            titulo="Composição"
            descricao="Os componentes não vivem isolados: aqui eles formam um bloco de preço completo, do jeito que apareceria em um produto real."
          >
            <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
              <Card
                titulo="Plano Pro"
                subtitulo="Todos os componentes, temas e suporte prioritário em um único pacote."
                footer="Renovação automática · cancele quando quiser"
                className="overflow-hidden"
              >
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-bold tracking-tight text-slate-900">
                    R$ 49
                  </span>
                  <span className="pb-1 text-sm text-slate-500">/mês</span>
                </div>

                <Badge variant="brand" className="mt-3">
                  Mais popular
                </Badge>

                <div className="mt-5 space-y-3">
                  <Input
                    label="E-mail para contato"
                    type="email"
                    placeholder="voce@exemplo.com"
                    hint="Enviamos o recibo e os avisos de renovação."
                    autoComplete="email"
                  />
                  <Button fullWidth>Assinar o Plano Pro</Button>
                  <Alert variant="success" titulo="Cupom aplicado">
                    O desconto de 20% já está incluído no valor acima.
                  </Alert>
                </div>
              </Card>

              <Card
                titulo="O que essa composição mostra"
                subtitulo="Um card de produto montado só com peças do sistema."
              >
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
                  <li className="flex gap-2">
                    <span aria-hidden="true" className="text-indigo-600">•</span>
                    <span>
                      <strong className="font-semibold text-slate-800">Card</strong> como
                      contêiner, com rodapé fixo para a letra miúda.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span aria-hidden="true" className="text-indigo-600">•</span>
                    <span>
                      <strong className="font-semibold text-slate-800">Badge</strong> marca
                      a oferta sem competir com o preço.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span aria-hidden="true" className="text-indigo-600">•</span>
                    <span>
                      <strong className="font-semibold text-slate-800">Input</strong> e{' '}
                      <strong className="font-semibold text-slate-800">Button</strong>{' '}
                      formam a ação principal, com validação acessível.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span aria-hidden="true" className="text-indigo-600">•</span>
                    <span>
                      <strong className="font-semibold text-slate-800">Alert</strong>{' '}
                      confirma o cupom logo abaixo do botão, no ponto de decisão.
                    </span>
                  </li>
                </ul>
              </Card>
            </div>
          </ShowcaseSection>
        </div>
      </main>

      <Footer />
    </>
  )
}
