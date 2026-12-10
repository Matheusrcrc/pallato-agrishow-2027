# Site Pallato · Agrishow 2027

Landing page de campanha do Pallato para a Agrishow 2027, com uma página principal e cinco páginas de formato. HTML, CSS e JavaScript puros: não precisa de build, servidor de aplicação ou banco de dados.

## Estrutura

| Arquivo | Função |
|---|---|
| `index.html` | Landing principal: hero, formato, prova, a feira, grupo, perguntas e formulário |
| `voucher.html` | Voucher de almoço |
| `vip.html` | Área VIP |
| `espaco-de-evento.html` | Espaço de evento (sala fechada por cortina) |
| `cafe-da-manha.html` | Café da manhã empresarial |
| `evento-fora-da-feira.html` | Casa de Campo, Espaço Loy e Casa Pallato |
| `assets/css/site.css` | Sistema visual (cores, tipografia, componentes) |
| `assets/js/site.js` | Menu, animações de entrada, UTM, WhatsApp e formulário |
| `assets/img/` | Imagens em WebP (fotos do espaço e imagens geradas) |
| `assets/fonts/` | Fonte Archivo, servida localmente |

## Antes de publicar

1. **WhatsApp.** Abra `assets/js/site.js` e preencha `CONFIG.whatsapp` com o número comercial no formato internacional, só dígitos (ex.: `5516999999999`). Enquanto estiver vazio, os botões e o formulário usam o e-mail `comercial@buffetpallato.com.br`.
2. **Capacidades.** Os números usados na página (sala até 60 pessoas, mesas VIP de 8 a 10 lugares, café da manhã até 60) vieram da reunião com o comercial e precisam de confirmação antes de o site ir ao ar.
3. **Fotos.** As imagens `hero`, `vip`, `evento` e `voucher` foram geradas com o Nano Banana a partir de fotos reais do espaço. As demais (`sala`, `salao`, `lounge`, `interior`, `noturno`, `fachada`) são fotos do próprio Pallato. Vale trocar por material oficial da assessoria quando houver.
4. **Dados da feira.** As estatísticas da Agrishow 2026 e a data de 2027 estão citadas na página com a fonte no rodapé da seção "O tamanho do que está em jogo". Confirme com o material oficial da organização antes da publicação.

## Como testar localmente

```bash
cd pallato-site
python3 -m http.server 8000
```

Abra `http://localhost:8000`.

## Como publicar

Qualquer hospedagem estática funciona. As três mais rápidas:

- **Netlify Drop** (`app.netlify.com/drop`): arraste a pasta `pallato-site` e o site fica no ar em segundos, com URL própria.
- **Vercel** (`vercel.com/new`): importe a pasta ou o repositório; o framework é "Other", sem build.
- **GitHub Pages**: suba a pasta em um repositório e ative o Pages na branch principal.

Depois de publicar, aponte um subdomínio do Pallato (por exemplo `agrishow.pallatoaltagastronomia.com.br`) e configure o pixel de rastreamento, se houver mídia paga.

## Rastreamento de campanha

O site já captura parâmetros UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) e inclui esses dados no corpo do e-mail gerado pelo formulário. Para medir visitas, basta colar o snippet do Google Analytics 4 ou do Meta Pixel antes de `</head>` em cada página.
