# Jonatha Figueiredo — Portfólio Profissional

**Desenvolvimento de software, infraestrutura de TI e automação.**

Portfólio pessoal de Jonatha Figueiredo, estudante de Análise e Desenvolvimento de Sistemas pela UNINTER e técnico em Eletrotécnica pela FAETEC, no Rio de Janeiro, Brasil.

[**Acessar portfólio**](https://odevfigueiredo.github.io/jonathafigueiredo/) · [LinkedIn](https://www.linkedin.com/in/jonathafigueiredo/) · [GitHub](https://github.com/odevfigueiredo)

[![Portfolio browser checks](https://github.com/odevfigueiredo/jonathafigueiredo/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/odevfigueiredo/jonathafigueiredo/actions/workflows/quality.yml) [![Validate published portfolio](https://github.com/odevfigueiredo/jonathafigueiredo/actions/workflows/deploy-validation.yml/badge.svg?branch=main)](https://github.com/odevfigueiredo/jonathafigueiredo/actions/workflows/deploy-validation.yml)

## Sobre

O site reúne minha trajetória, formação, competências em desenvolvimento e projetos independentes. Seu objetivo é apresentar experiências práticas em software e infraestrutura, com foco em soluções úteis, documentação e aprendizado contínuo.

## Projetos em destaque

- **Centavento** — aplicativo multiplataforma de organização financeira pessoal, em desenvolvimento, com publicação planejada na Google Play. Ainda não disponível para download público.
- **[SurvivalServer](https://github.com/odevfigueiredo/SurvivalServer)** — plataforma de armazenamento e biblioteca digital offline para redes locais.
- **[FinTrack](https://github.com/odevfigueiredo/fintrack)** — aplicação de gestão financeira pessoal.
- **[FitPlanner](https://github.com/odevfigueiredo/fitplanner)** — projeto de planejamento de treinos.
- **[FinanceQuest](https://github.com/odevfigueiredo/financequest)** — educação financeira gamificada.

### Outros projetos selecionados

- [BackupGuardian](https://github.com/odevfigueiredo/BackupGuardian) — backup e recuperação de arquivos.
- [WikiAI Offline](https://github.com/odevfigueiredo/WikiAIOffline) — acervos offline e IA local.
- [Arca Offline](https://github.com/odevfigueiredo/ArcaOffline) — organização de documentos e informações essenciais.
- [SignalSOS](https://github.com/odevfigueiredo/SignalSOS) — projeto Android de sinalização de emergência.

## Recursos do site

- Interface responsiva com identidade visual escura e vermelha, sem dependências JavaScript externas.
- Dois projetos principais destacados e catálogo filtrável por área.
- Metadados para mecanismos de busca e compartilhamento.
- Apresentação profissional, formação e competências.
- Catálogo de projetos e links para documentação pública.
- Navegação por seções, foco de teclado e suporte à preferência por movimento reduzido.
- Contato por LinkedIn, GitHub e e-mail; o formulário prepara uma mensagem no aplicativo de e-mail do visitante, sem enviar dados pelo site.

## Tecnologias e estrutura

HTML5, CSS3 e JavaScript puro, com hospedagem pelo GitHub Pages.

| Arquivo | Finalidade |
| --- | --- |
| `index.html` | Conteúdo e estrutura da página |
| `estilo.css` | Identidade visual, layout e responsividade |
| `script.js` | Navegação, interações e validação do formulário |

## Executar localmente

Clone o repositório e abra `index.html` no navegador:

```bash
git clone https://github.com/odevfigueiredo/jonathafigueiredo.git
cd jonathafigueiredo
```

Não é necessário instalar dependências para visualizar o site. A foto de perfil do GitHub pode exigir conexão com a internet; o restante do layout usa fontes do sistema. Sem JavaScript, a navegação e os projetos permanecem acessíveis, e os links diretos de contato continuam disponíveis.

## Testar o portfólio

Com Node.js 22, rode `npm ci` e `npx playwright install chromium`. Inicie `python -m http.server 8000` na raiz do projeto. Em outro terminal, execute `npm run test:browser`.

O CI testa quatro larguras de tela, navegação por teclado, filtros de projetos e validação do formulário. Depois da publicação, o GitHub Actions compara HTML, CSS e JavaScript por SHA-256 e repete os testes de navegação no endereço público.

## Contato

- [LinkedIn](https://www.linkedin.com/in/jonathafigueiredo/)
- [GitHub](https://github.com/odevfigueiredo)

---

Portfólio mantido por Jonatha Figueiredo.
