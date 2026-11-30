# Site do Ato Social: como configurar e manter

Guia para quem vai cuidar do site e dos cadastros. Não precisa saber programar: tudo é feito pelo navegador.

- **Site no ar:** https://gebrimmkt.github.io/atosocial/
- **Código do site:** https://github.com/GEBRIMMKT/atosocial
- **Custo:** zero. O site fica no GitHub Pages e os cadastros numa planilha do Google, ambos gratuitos. O único custo é o do domínio próprio (anual, no registrador).

## Como as partes se conectam

1. A pessoa abre o site (pelo link da bio do Instagram) e preenche o formulário de **voluntário** ou de **empresa parceira**.
2. O site envia os dados para um pequeno programa do Google (Apps Script) instalado na conta Google da creche.
3. Esse programa grava uma linha nova numa **planilha privada** do Google Drive. Só quem tem acesso à planilha vê os dados.

O site não guarda nenhum dado. O endereço do programa fica visível no código do site, mas ele **só aceita envios**: não existe nenhum jeito de ler a planilha por ele.

---

## 1. Ativar os formulários (uma vez só, cerca de 10 minutos)

Enquanto esta etapa não for feita, os formulários mostram a mensagem "O cadastro on-line está sendo ativado" e um botão para o WhatsApp. Nada se perde.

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

## 4. Conectar o domínio próprio

Quando a responsável enviar o domínio (exemplo: `seudominio.com.br`), faça nesta ordem.

### a) Verificar o domínio no GitHub (protege contra uso indevido)

1. No GitHub: foto do perfil → **Settings** → **Pages** → **Add a domain**.
2. Digite o domínio (sem `www`). O GitHub mostra um registro **TXT** para criar.
3. No painel do domínio (Registro.br, Hostinger, GoDaddy etc.), crie esse TXT, volte ao GitHub e clique em **Verify**.

### b) Apontar o domínio para o site (no painel do domínio)

Apague os registros **A** e **CNAME** antigos de `@` (raiz) e de `www` que apontam para outro site. **Não mexa** nos registros **MX** nem nos TXT de e-mail, senão o e-mail da instituição para de funcionar.

| Tipo | Nome | Valor |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA (opcional) | @ | 2606:50c0:8000::153 |
| AAAA (opcional) | @ | 2606:50c0:8001::153 |
| AAAA (opcional) | @ | 2606:50c0:8002::153 |
| AAAA (opcional) | @ | 2606:50c0:8003::153 |
| CNAME | www | gebrimmkt.github.io |

> No **Registro.br**: Domínio → **DNS** → "Editar zona" (se aparecer "Utilizar DNS do Registro.br", ative antes).

### c) Informar o domínio no repositório

1. Em https://github.com/GEBRIMMKT/atosocial → **Settings** → **Pages** → **Custom domain** → digite `www.seudominio.com.br` → **Save**. O GitHub cria sozinho um arquivo `CNAME` no repositório.
2. A propagação leva de alguns minutos até 24 a 48 horas. Quando o aviso ficar verde, marque **Enforce HTTPS** (o cadeado).
3. O endereço sem `www` passa a redirecionar sozinho para o `www`.

### d) Depois que o domínio estiver no ar

- Em `index.html`, troque `https://gebrimmkt.github.io/atosocial/` pelo novo endereço nas linhas `og:url` e `og:image`. É a prévia que aparece ao compartilhar o link.
- Atualize o link da bio do Instagram.
- O programa dos formulários **não precisa** de mudança.

---

## 5. Passar o site para uma conta da instituição (opcional)

Hoje o código está na conta GitHub **GEBRIMMKT**. Se a creche criar uma conta própria no GitHub:

1. No repositório: **Settings** → (fim da página) **Transfer ownership** → informe a conta da creche.
2. O endereço provisório muda para `https://<conta-da-creche>.github.io/atosocial/`. Com domínio próprio, nada muda para o público.
3. Se o endereço mudar, atualize `og:url` e `og:image` no `index.html` e o `/atosocial/` dentro do `404.html` (se o nome do repositório mudar).

---

## Antes de divulgar o link no Instagram

- [ ] Formulários ativados (seção 1) e cadastro de teste conferido na planilha.
- [ ] Autorização de uso de imagem das crianças que aparecem nas fotos e no vídeo.
- [ ] Números e textos validados pela instituição: 90 crianças, 6 meses a 4 anos, início em 2023, sem ajuda do governo, endereço, CNPJ, chave PIX e WhatsApp.
- [ ] Política de Privacidade lida e aprovada pela instituição. Ela é um modelo; se houver assessoria jurídica, vale uma revisão.
- [ ] Planilha compartilhada só com quem vai atender os cadastros.
