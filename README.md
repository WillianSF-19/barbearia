# Modern Barber Shop

Landing page fictícia de barbearia desenvolvida exclusivamente para fins de estudo e portfólio. O projeto utiliza HTML, CSS e JavaScript puro, sem frameworks, dependências ou processo de build.

> **Aviso importante:** este projeto não representa uma barbearia real. Nome da barbearia, data de fundação, experiência, endereço, cidade, estado, telefone, WhatsApp, horários, preços, serviços, disponibilidade, localização e demais informações comerciais são fictícios e meramente demonstrativos. O número do WhatsApp é um placeholder: não envie mensagens para ele e substitua-o antes de qualquer uso real. O link do Google Maps também é demonstrativo e não representa a localização de um estabelecimento real.

## Objetivos do projeto

- Construir uma interface institucional de barbearia.
- Apresentar serviços e preços.
- Demonstrar um fluxo de agendamento pelo WhatsApp.
- Praticar HTML semântico.
- Aplicar SEO técnico.
- Implementar acessibilidade.
- Desenvolver responsividade.
- Praticar JavaScript sem frameworks.
- Aplicar aprimoramento progressivo.

## Tecnologias

- HTML5
- CSS3
- JavaScript

## Funcionalidades

- Cabeçalho e navegação responsivos.
- Menu móvel acessível por teclado.
- Navegação interna entre as seções.
- Apresentação de serviços e preços.
- Seção institucional.
- Área de contato.
- Formulário demonstrativo de agendamento.
- Integração demonstrativa com WhatsApp.
- Tratamento de pop-up bloqueado.
- Data mínima para agendamento.
- Avisos acessíveis de validação.
- CTA flutuante.
- Atualização automática do ano.
- Funcionamento progressivo sem JavaScript.
- Suporte a `prefers-reduced-motion`.
- Foco visível.
- Layout responsivo.
- Aviso de projeto fictício.

## Estrutura do projeto

```text
barbearia/
├── css/
│   └── styles.css
├── img/
│   ├── about.jpg
│   └── hero.jpg
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

## Como executar localmente

1. Clone o repositório:

   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```

2. Entre na pasta do projeto:

   ```bash
   cd barbearia
   ```

3. Abra o `index.html` com a extensão Live Server no Visual Studio Code.

Como alternativa, se o Python estiver instalado, inicie um servidor local:

```bash
python -m http.server 8000
```

Depois, acesse `http://localhost:8000/`.

Não existe processo de build, não há dependências, não é necessário executar `npm install` e o projeto não possui `package.json`.

## WhatsApp demonstrativo

O número usado na integração é um placeholder. Os links existem apenas para demonstrar tecnicamente a abertura do WhatsApp e nenhuma mensagem é enviada automaticamente. A abertura ocorre somente após uma ação voluntária do usuário.

Não envie mensagens ao número demonstrativo. Antes de qualquer uso real, ele precisa ser substituído por um número autorizado. O formulário apenas monta a mensagem no navegador e abre o destino demonstrativo para revisão do usuário.

## Formulário e privacidade

O formulário é exclusivamente demonstrativo e não devem ser inseridos dados pessoais reais. O projeto não possui backend nem banco de dados e não armazena informações em cookies, `localStorage` ou `sessionStorage`.

Com o JavaScript desativado, os campos permanecem desabilitados para evitar envio inseguro. Em uma aplicação real, seriam necessárias medidas adequadas de privacidade, segurança e tratamento de dados, definidas conforme o contexto efetivo do serviço.

## HTML semântico e SEO técnico

O projeto implementa:

- `lang="pt-BR"`.
- Exatamente um elemento `main`.
- Exatamente um `h1`.
- Hierarquia lógica de headings.
- `title` e meta description.
- Meta `theme-color`.
- Metadados básicos de Open Graph.
- Twitter Card.
- Imagens com textos alternativos e dimensões declaradas.
- Conteúdo principal disponível sem JavaScript.
- Links internos com destinos válidos.

Não foram adicionados canonical, `og:url`, imagem social absoluta, dados estruturados de `BarberShop` ou `LocalBusiness`, `robots.txt` ou `sitemap.xml`. Esses recursos dependem de domínio, URLs e informações comerciais reais e verificáveis.

## Acessibilidade

- Link para pular ao conteúdo principal.
- Navegação por teclado.
- Foco visível.
- Menu móvel com gerenciamento de foco.
- Fechamento do menu com a tecla Escape.
- Nomes acessíveis para controles e links.
- Mensagens de estado com `aria-live`.
- Contraste melhorado.
- Áreas mínimas de toque.
- Respeito à preferência por redução de movimento.
- Funcionamento básico sem JavaScript.

## Responsividade

O layout se adapta a computadores, tablets, celulares e telas estreitas. Menu, cards de serviços, formulário, área de contato e CTA flutuante possuem comportamentos responsivos para preservar leitura, navegação e interação.

## Imagens

O projeto utiliza `hero.jpg` e `about.jpg`, ambas com dimensões de 1200 × 800 pixels. A autoria, a licença e a autorização de uso dessas imagens precisam ser verificadas antes de qualquer publicação. Este projeto não afirma que elas sejam próprias ou livres de restrições.

A criação de versões WebP ou AVIF pode ser considerada como melhoria futura.

## Melhorias futuras

- Substituir os dados demonstrativos por dados reais e autorizados.
- Substituir o número placeholder do WhatsApp.
- Configurar uma localização real.
- Confirmar a licença e a autorização de uso das imagens.
- Criar versões WebP ou AVIF.
- Criar imagens responsivas com `srcset`.
- Implementar um backend seguro.
- Criar uma política de privacidade adequada ao uso real.
- Configurar canonical quando houver um domínio definitivo.
- Adicionar uma imagem social real.
- Criar `robots.txt` e `sitemap.xml` após a publicação.
- Adicionar dados estruturados somente com informações verificáveis.
- Adicionar testes automatizados.
- Realizar testes formais com leitores de tela.

## Autoria

Willian da Silva Figueiredo
