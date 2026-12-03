# Site do Ato Social: como configurar e manter

Guia para quem vai cuidar do site e dos cadastros. Não precisa saber programar: tudo é feito pelo navegador.

- **Site no ar:** https://atosocial.com.br (o endereço provisório https://gebrimmkt.github.io/atosocial/ redireciona para ele)
- **Código do site:** https://github.com/GEBRIMMKT/atosocial
- **Planilha de cadastros (privada):** "Cadastros do site · Ato Social", no Google Drive da conta que instalou o programa (abas "Voluntários" e "Empresas parceiras"). O link é enviado só para quem cuida dos cadastros.
- **Programa que alimenta a planilha:** projeto "Cadastros do site - Ato Social" no Apps Script (https://script.google.com), publicado como app da web em 03/12/2026.

> **Situação atual (03/12/2026):** formulários **ativos**. A planilha e o programa foram instalados na conta Google da responsável pelo site (Athenia Studio). Para a equipe da creche ver e editar, use **Compartilhar** na planilha e convide os e-mails da equipe como **Editor**. Nunca use "Qualquer pessoa com o link". Se no futuro a creche quiser a planilha na própria conta, refaça a seção 1 com a conta da creche e troque o endereço em `config.js`.
- **Custo:** zero. O site fica no GitHub Pages e os cadastros numa planilha do Google, ambos gratuitos. O único custo é o do domínio próprio (anual, no registrador).

## Como as partes se conectam

1. A pessoa abre o site (pelo link da bio do Instagram) e preenche o formulário de **voluntário** ou de **empresa parceira**.
2. O site envia os dados para um pequeno programa do Google (Apps Script) instalado numa conta Google (hoje, a da responsável pelo site na Athenia Studio).
3. Esse programa grava uma linha nova numa **planilha privada** do Google Drive. Só quem tem acesso à planilha vê os dados.

O site não guarda nenhum dado. O endereço do programa fica visível no código do site, mas ele **só aceita envios**: não existe nenhum jeito de ler a planilha por ele.

---

## 1. Ativar os formulários (uma vez só, cerca de 10 minutos)

**Já feito em 03/12/2026.** Os passos abaixo servem para reinstalar ou mudar a planilha de conta. Enquanto esta etapa não é feita, os formulários mostram a mensagem "O cadastro on-line está sendo ativado" e um botão para o WhatsApp. Nada se perde.

> **Use a conta Google da creche**, e não uma conta pessoal. A planilha vai ficar no Drive da conta que fizer a instalação, e a responsável pelos dados (LGPD) é a instituição.

1. Entre em **https://script.google.com** com a conta Google da creche.
2. Clique em **Novo projeto**. No topo, troque "Projeto sem título" por `Cadastros do site Ato Social`.
3. Apague todo o texto que aparece no editor.
4. Abra o arquivo [`formularios/Code.gs`](formularios/Code.gs) (no GitHub: clique no arquivo e depois no botão de copiar, no canto direito). Cole o conteúdo inteiro no editor e clique no ícone de **disquete** (Salvar).
5. Na barra de cima, ao lado de "Depurar", escolha a função **`configurar`** e clique em **Executar**.
6. O Google vai pedir autorização:
   - **Revisar permissões** → escolha a conta da creche.
   - Aparece o aviso "O Google não verificou este app". Isso é normal para programas próprios. Clique em **Avançado** → **Acessar Cadastros do site Ato Social (não seguro)** → **Permitir**.
7. No **Registro de execução** (parte de baixo da tela) aparece o link da planilha criada: **Cadastros do site · Ato Social**, com as abas "Voluntários" e "Empresas parceiras". Ela também fica no Google Drive da conta.
8. Clique em **Implantar** → **Nova implantação**.
   - Na engrenagem ao lado de "Selecionar tipo", escolha **App da Web**.
   - Descrição: `site`
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**. Isso quer dizer "qualquer pessoa pode **enviar** um cadastro", e não "ver a planilha".
   - Clique em **Implantar** e copie o **URL do app da Web**. Ele termina em `/exec`.
9. No GitHub, abra o arquivo [`config.js`](config.js) e clique no **lápis** (Editar). Cole o endereço entre as aspas de `endpointCadastros`:

   ```js
   endpointCadastros: 'https://script.google.com/macros/s/XXXXXXXX/exec',
   ```

   Clique em **Commit changes** → **Commit changes**. Em 1 a 2 minutos o site já está atualizado.
10. **Teste:** abra o site, envie um cadastro de teste e confira se a linha aparece na planilha. Depois apague essa linha.

### Se precisar mudar o programa depois

Edite o código no script.google.com e salve. Depois vá em **Implantar** → **Gerenciar implantações** → lápis → em "Versão", escolha **Nova versão** → **Implantar**. O endereço `/exec` continua o mesmo e não é preciso mexer no site.

### Aviso por e-mail (opcional)

No `Code.gs`, preencha `EMAILS_AVISO` com um ou mais e-mails separados por vírgula, por exemplo `'contato@exemplo.com'`, e publique uma nova versão (passo acima). O aviso diz apenas "novo cadastro de voluntário/empresa" e **não leva dados da pessoa**. Os dados ficam só na planilha.

---

## 2. Gerenciar os cadastros com segurança (LGPD)

### Quem pode ver

- Só a conta que instalou o programa tem acesso no começo.
- Para dar acesso a outra pessoa responsável, abra a planilha → **Compartilhar** → digite o e-mail dela → escolha **Editor** (se for atualizar o status) ou **Leitor**.
- **Nunca** use "Qualquer pessoa com o link".
- Quando alguém sair da equipe, remova o acesso dessa pessoa no mesmo botão **Compartilhar**.
- Ative a **verificação em duas etapas** na conta Google da creche (myaccount.google.com → Segurança).

### Rotina sugerida

| Coluna | Para que serve |
|---|---|
| **Status (uso interno)** | Lista com: Novo · Em contato · Confirmado · Não seguiu · Excluir dados |
| **Observações da equipe** | Anotações internas (ex.: "combinado sábado de manhã") |
| **Consentimento (LGPD)** / **Declarou ter 18 anos ou mais** | Registro do aceite da Política de Privacidade e da declaração de idade, gravados no envio |

- Responda pelo WhatsApp informado e atualize o **Status**.
- A cada 6 meses, revise os cadastros "Não seguiu" e apague os que não forem mais necessários. A Política de Privacidade promete essa revisão.
- Evite baixar a planilha em computadores compartilhados e não encaminhe prints com dados das pessoas em grupos.

### Quando alguém pedir para apagar os dados

1. Confirme o pedido com a pessoa (pelo mesmo WhatsApp ou e-mail do cadastro).
2. Na planilha, clique com o botão direito no **número da linha** → **Excluir linha**.
3. Responda confirmando a exclusão. O prazo de referência da LGPD para atender é de até 15 dias.

### Proteções que já vêm no programa

- Aceita no máximo 60 cadastros por hora (contra spam em massa).
- Bloqueia o mesmo envio repetido por 15 minutos.
- Campo "armadilha" invisível e tempo mínimo de preenchimento, contra robôs.
- Neutraliza textos que tentem virar fórmula na planilha.
- Não grava IP, localização nem nenhum dado além do que a pessoa digitou.

---

## 3. Atualizar o site

Tudo pelo navegador, em https://github.com/GEBRIMMKT/atosocial:

1. Clique no arquivo que quer mudar → **lápis** (Editar).
2. Faça a alteração (use **Ctrl+F** ou **Cmd+F** para achar o texto).
3. Clique em **Commit changes** → **Commit changes**.
4. Espere 1 a 2 minutos e recarregue o site. Se não mudar, abra numa aba anônima.

### Onde fica cada coisa

| Quero mudar… | Arquivo |
|---|---|
| Textos, números da creche, seções | `index.html` |
| WhatsApp, chave PIX, Instagram | `config.js` (e também os textos visíveis em `index.html` e `politica-de-privacidade.html`: procure por `98256` ou `50.980`) |
| Fotos da galeria e do "Um dia em atos" | lista `FOTOS` e lista `ATOS` em `site.js` |
| Cores e tamanhos | `site.css` (variáveis no começo do arquivo) |
| Texto da política | `politica-de-privacidade.html` (atualize também a data "Última atualização") |
| Vídeo | `video/video-creche.mp4` |

### Trocar ou incluir fotos

- Prepare a foto em JPG com 1200 px no lado maior e até 400 KB. O Canva ou o Lightroom exportam assim.
- No GitHub, entre na pasta `img/fotos` → **Add file** → **Upload files** → arraste a foto → **Commit changes**.
- Se usar **o mesmo nome** de uma foto que já existe, ela é substituída e não precisa mexer em mais nada.
- Se for um nome novo, acrescente o nome (sem `.jpg`) na lista `FOTOS` do `site.js`.
- **Só publique fotos de crianças com autorização de imagem assinada pelos responsáveis.**

### Desfazer um erro

Cada alteração fica salva no histórico. Abra o arquivo → **History** → escolha a versão anterior → copie o conteúdo antigo e cole de volta no editor.

---

## 4. Domínio atosocial.com.br (configurado em 30/11/2026)

O domínio já aponta para este site. Esta seção explica como ficou e onde mexer, se um dia precisar.

### Onde fica o DNS

- O domínio está no **Registro.br** (vence em 24/09/2028) e usa o **DNS gratuito do próprio Registro.br**, em **modo avançado**.
- Para ver ou editar: Registro.br → **Painel** → atosocial.com.br → seção **DNS** → **Configurar zona DNS**. A lista tem várias páginas ("1-10 de 22"). Depois de qualquer mudança, clique em **Salvar alterações**. O Registro.br publica a cada 5 minutos.
- O Registro.br **não aceita registros SRV**. Os quatro SRV da hospedagem antiga (configuração automática de e-mail, agenda e contatos) ficaram de fora. O envio e o recebimento de e-mail não dependem deles.

### Registros em uso

| Tipo | Nome | Valor | Para quê |
|---|---|---|---|
| A (4 registros) | atosocial.com.br | 185.199.108.153 · .109.153 · .110.153 · .111.153 | site (GitHub Pages) |
| AAAA (4 registros) | atosocial.com.br | 2606:50c0:8000::153 · 8001 · 8002 · 8003 | site (IPv6) |
| CNAME | www | gebrimmkt.github.io | site com `www` |
| MX | atosocial.com.br | 10 mail.atosocial.com.br | recebimento de e-mail |
| A | mail | 50.6.172.165 | servidor de e-mail (hospedagem Virtualiza Brasil) |
| TXT | atosocial.com.br | `v=spf1 ip4:50.6.172.165 +mx ip4:162.240.151.189 ~all` | autorização de envio (SPF) |
| TXT | default._domainkey | `v=DKIM1; k=rsa; p=…` (chave do cPanel) | assinatura de e-mail (DKIM) |
| A | ftp, webmail, cpanel, whm, webdisk, autodiscover, autoconfig, cpcalendars, cpcontacts | 50.6.172.165 | serviços da hospedagem |

> **E-mail @atosocial.com.br:** continua na hospedagem antiga (Virtualiza Brasil). Para ler pelo navegador, use **https://webmail.atosocial.com.br**. Em programas de e-mail (Outlook, celular), o servidor de entrada e saída deve ser **mail.atosocial.com.br**, nunca só `atosocial.com.br`, porque esse endereço agora é o site. **Não apague** os registros de e-mail acima.

> **Se a hospedagem antiga for cancelada**, o e-mail @atosocial.com.br para de funcionar. Antes disso, é preciso migrar o e-mail para outro serviço e trocar os registros MX, `mail`, SPF e DKIM.

### No GitHub

- Repositório → **Settings** → **Pages**: o domínio personalizado é `atosocial.com.br`, com **Enforce HTTPS** ligado. O arquivo `CNAME` do repositório guarda esse endereço. **Não apague esse arquivo.**
- O `www.atosocial.com.br` e o endereço provisório do GitHub redirecionam sozinhos para `https://atosocial.com.br`.
- O cadeado (certificado HTTPS) é gratuito e o GitHub o renova sozinho. O primeiro certificado foi emitido em 03/12/2026.
- **Se o navegador mostrar "Não seguro":** em **Settings** → **Pages**, apague o domínio personalizado, clique em **Save**, digite `atosocial.com.br` de novo e salve. Isso faz o GitHub pedir um novo certificado, o que leva alguns minutos. Quando ele sair, marque **Enforce HTTPS**. O GitHub apaga e recria o arquivo `CNAME` sozinho nesse processo, e isso é normal.

### Para voltar ao site antigo (só em emergência)

O site antigo continua intacto no servidor 50.6.172.165, e o backup está na pasta `BACKUP SITE ANTIGO atosocial.com.br (30-11-2026)`. Para voltar:
1. Na zona DNS, troque os 4 registros A de `atosocial.com.br` por um único A `50.6.172.165` e apague os AAAA.
2. Troque o CNAME `www` para `atosocial.com.br`.

---

## 5. Passar o site para uma conta da instituição (opcional)

Hoje o código está na conta GitHub **GEBRIMMKT**. Se a creche criar uma conta própria no GitHub:

1. No repositório: **Settings** → (fim da página) **Transfer ownership** → informe a conta da creche.
2. Para o público nada muda, porque o site continua em `atosocial.com.br`. Depois da transferência, confira em **Settings** → **Pages** se o domínio personalizado continua `atosocial.com.br` com **Enforce HTTPS** ligado.
3. Troque o CNAME `www` na zona DNS do Registro.br para `<conta-da-creche>.github.io`.

---

## Antes de divulgar o link no Instagram

- [ ] Formulários ativados (seção 1) e cadastro de teste conferido na planilha.
- [ ] Autorização de uso de imagem das crianças que aparecem nas fotos e no vídeo.
- [ ] Números e textos validados pela instituição: 90 crianças, 6 meses a 4 anos, início em 2023, sem ajuda do governo, endereço, CNPJ, chave PIX e WhatsApp.
- [ ] Política de Privacidade lida e aprovada pela instituição. Ela é um modelo; se houver assessoria jurídica, vale uma revisão.
- [ ] Planilha compartilhada só com quem vai atender os cadastros.
