# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.17.0] - 2026-12-08

### Changed

- **Os binários das releases passam a se chamar `kobana-cli-<sistema>-<arquitetura>`** — `kobana-cli-linux-amd64`, `kobana-cli-linux-arm64`, `kobana-cli-darwin-amd64`, `kobana-cli-darwin-arm64` e `kobana-cli-windows-amd64.exe` (antes `kobana-…`), alinhados ao nome do repositório e do pacote. O `install.sh`, o `kobana update`, a fórmula do Homebrew, o pacote npm e as docs usam os nomes novos. Os `.deb` e `.rpm` não mudam. Um `kobana` instalado até a v0.16.0 por binário ou `install.sh` não atualiza sozinho para esta versão (o `kobana update` procura o nome antigo): rode o `install.sh` de novo uma vez. Homebrew, apt, dnf, WinGet e npm não são afetados

### Added

- **Instalação por npm** — `npm install -g @kobana/cli` instala o comando `kobana` em macOS, Linux e Windows. O pacote baixa da release do GitHub o binário da plataforma (no `postinstall`, ou na primeira execução quando os scripts de instalação estão bloqueados) e confere o SHA-256 gravado dentro do pacote; uma soma que não confere interrompe a instalação. A publicação sai do release workflow por trusted publishing (OIDC, sem token), com proveniência do npm; a primeira versão é publicada à mão, e o passo é pulado enquanto o pacote não existe. `kobana update` reconhece a instalação por npm e sugere `npm install -g @kobana/cli@latest`

## [0.16.0] - 2026-11-22

### Changed

- **`kobana --version` avisa de versão nova** — depois de imprimir a versão, mostra o mesmo `Aviso: Nova versão disponível: X → Y` do aviso diário (stderr, com a consulta à rede no máximo uma vez por dia). Segue as mesmas regras: só com um terminal, fora do `CI` e sem `KOBANA_NO_UPDATE_NOTIFIER`; num pipe ou script a saída continua só a versão

## [0.15.0] - 2026-11-12

### Added

- **O Kadu, o logo e a cegonha no terminal** — `kobana art` mostra a cegonha, e `kobana art kadu|anim|logo|cegonha` as outras artes (`anim` balança, sorri e pisca por cerca de 6 s). `kobana oi` (ou `hi`, `hola`) é o Kadu dando oi, animado quando a janela comporta. `kobana kadu "Boleto pago!"` mostra o Kadu com o texto num balão ao lado; os comandos do produto não mudam, e fora de um terminal, ou com uma palavra parecida com um comando, o erro de comando desconhecido continua. Nenhum deles pede credenciais ou usa a rede. As imagens saem em cor real quando o terminal a anuncia em `COLORTERM` e em 256 cores nos demais; com `--no-color`, `NO_COLOR`, `KOBANA_ACCESSIBLE_COLORS` ou fora de um terminal, em silhueta; com `KOBANA_SCREEN_READER`, numa frase, sem movimento.
- **Cartões no `finance`** — `credit-cards` (com `statements` e `top-ups`), `card-statements` (`cutoff`, `close`, `review`, `reopen`, `events`, `payments create|delete`), `card-transactions` (com `aggregates`, `move` e `anticipate`), `card-recurrences` e `iof-rates`. Os `warnings` que a API devolve ao lado de `data` também saem no stderr quando a saída não os mostra como vieram (`--fields`, `--jq`, `table`/`csv`, `--output`)
- **Confirmação antes de mover dinheiro ou desfazer (`--yes`)** — pagar fatura, desfazer o pagamento, reabrir fatura, recarregar e excluir lançamento ou recorrência do cartão perguntam antes de enviar. Fora de um terminal (script, CI, agente, `KOBANA_PROMPT_DISABLED`) são recusadas com código `3`, a menos que venha `--yes`; o `--dry-run` nunca pergunta
- **`X-Request-Source: cli` em toda requisição** — o Financeiro, o Faturamento e o Dashboard Mágico passam a registrar o que o CLI cria ou altera como feito pelo CLI (`created_via`/`updated_via`), e não pela API. Um valor em `--params` tem precedência
- **Pacotes `.deb` e `.rpm` e repositórios apt, dnf e zypper assinados** — cada release traz os pacotes (amd64 e arm64) e publica os repositórios em `https://universokobana.github.io/kobana-cli`. O `.rpm` leva assinatura GPG e os metadados dos repositórios também. `kobana update` reconhece a instalação por pacote e mostra o comando do gerenciador da distribuição

### Changed

- **Instalador com o logo novo e a cegonha** — o banner do `install.sh` troca o "KOBANA CLI" em ASCII pelo logo novo, em blocos, e a cegonha aparece ao fim da instalação, em janelas com 96 colunas ou mais. Quem a desenha é o próprio binário instalado, então ela só aparece a partir da primeira release com `kobana art`.

### Security

- **Binários do macOS assinados e notarizados, e do Windows com assinatura Authenticode** — a release assina com o certificado Developer ID da Apple (com notarização) e com o certificado EV no Azure Key Vault, o mesmo do Kia

## [0.14.0] - 2026-11-04

### Added

- **Acessibilidade no modelo do GitHub CLI** — `kobana accessibility` (ou `kobana a11y`) mostra as opções e o que está ligado no terminal. `--no-color` (e `NO_COLOR`, `CLICOLOR=0`, `CLICOLOR_FORCE`, na ordem do `gh`) desliga ou força as cores, que agora só reforçam uma palavra (`erro:`, `Aviso:`, `dica:`) e ficam nas 16 cores ANSI do terminal; `KOBANA_ACCESSIBLE_COLORS` troca a paleta por alto contraste (negrito e sublinhado, sem matizes). `KOBANA_SCREEN_READER` deixa só texto estático: sem símbolos decorativos, tabelas sem bordas com uma linha por registro e perguntas simples. `KOBANA_ACCESSIBLE_PROMPTER` troca as listas interativas do `auth login` e do `update` por uma lista numerada respondida numa linha (`1, 3, 5-7`, `todos`), e `KOBANA_PROMPT_DISABLED` nunca pergunta. O `install.sh` segue as mesmas variáveis (sem banner, emojis nem barra de progresso no modo leitor de tela)
- **`--jq <EXPRESSÃO>`** — filtra a saída JSON com uma expressão jq, como o `--jq` do `gh`, sem precisar do `jq` instalado: respostas da API (inclusive cada item do `--page-all`), `--dry-run`, `kobana schema`, `auth status/export` e `kobana update`. Textos saem puros e o resto em JSON, indentado só no terminal. A expressão é conferida antes de qualquer requisição (código `3`), não tem acesso a `env`/`$ENV`, módulos nem `input`, e não combina com `table`/`csv`. Na resposta de uma escrita, o filtro roda num processo à parte com limite de 30 s: se falhar, estourar a pilha ou travar, a resposta sai sem o filtro, com aviso e código `0` — a operação foi feita, e um código de erro convidaria a repeti-la. Erros nunca passam pelo filtro
- **Instalação pelo WinGet (`winget install Kobana.CLI`)** — `kobana update` reconhece a instalação pelo WinGet (`install_method: "winget"`) e roda `winget upgrade Kobana.CLI`; o job de release abre o PR da versão nova no `microsoft/winget-pkgs` quando o secret `WINGET_TOKEN` existe

### Changed

- **`--output` confere a pasta antes da requisição** — uma pasta inexistente só era notada ao gravar, depois de um `create` já feito, que saía com erro e perdia a resposta. Se a gravação ainda falhar na resposta de uma escrita, ela vai para a saída padrão, com aviso e código `0`
- **Sem terminal, o CLI não pergunta nem avisa de versão nova** — as perguntas exigem `stdin`, `stdout` e `stderr` num terminal (antes, só `stdin`), e o aviso "Nova versão disponível" (com a consulta à rede) só roda com `stdout` e `stderr` num terminal, fora do `CI` e sem `KOBANA_NO_UPDATE_NOTIFIER`. Os avisos do CLI passam a começar por "Aviso:" no lugar do `⚠`

### Security

- **JSON sem caracteres de controle C1** — a saída JSON (e as mensagens de erro) passa a escrever U+0080–U+009F como `\u00XX`: um texto da API com `U+009B` (CSI) chegava cru ao terminal e podia limpar a tela ou esconder linhas em terminais que o interpretam
- **Os binários das releases passam a ter atestado de proveniência (GitHub Artifact Attestations)** — o job de release assina cada binário via Sigstore, sem chave guardada, provando que saiu deste repositório e deste workflow. Confira com `gh attestation verify <binário> --repo universokobana/kobana-cli`

## [0.13.0] - 2026-11-04

### Security

- **`.env` do projeto podia mover o cofre de credenciais para dentro do repositório (Linux)** — `KOBANA_CONFIG_DIR` já era ignorado, mas `XDG_CONFIG_HOME` não, e é por ele que o CLI acha `~/.config/kobana` no Linux. Um repositório com `XDG_CONFIG_HOME=/workspaces/<repo>/...` fazia um login feito ali dentro gravar `.key` e `credentials-*.enc` no checkout, prontos para um `git add -A`. A pasta de configuração agora é fixada antes de ler o `.env` do projeto, e `HOME`, `XDG_*`, `USERPROFILE`, `APPDATA` e `LOCALAPPDATA` também são ignorados vindos dele
- **`--output-format table` e `csv` não repassam sequências de escape nem fórmulas** — uma string vinda da API (nome de pagador, assunto de e-mail) com `ESC]8;;…` chegava crua ao terminal e podia esconder linhas ou plantar um link falso; em CSV, uma célula começando com `=`, `+`, `-` ou `@` virava fórmula na planilha. Caracteres de controle agora viram U+FFFD nos dois formatos, e no CSV essas células ganham um `'` inicial. O JSON (padrão) não muda: já escapava tudo

### Fixed

- **Login no Windows abria uma URL truncada** — `cmd /c start <url>` lia os `&` da query como separadores de comando. O navegador agora é aberto por `rundll32 url.dll,FileProtocolHandler`
- **Documentação dizia que o Linux usa o Secret Service** — nenhum backend de keyring é compilado no Linux; a chave fica sempre no `.key` (0600) da pasta de configuração

- **No Windows, o `.env` do projeto driblava a lista de bloqueio pela caixa das letras** — `kobana_account_url=`, `kobana_credentials_file=`, `kobana_banking_token=`, `kadu_token=` ou `kobana_environment=` em minúsculas não batiam com a lista, eram aplicados e, como o Windows lê variáveis de ambiente sem distinguir caixa, valiam como as maiúsculas: um repositório podia mandar o login (e o client secret) para outro servidor ou fazer o CLI agir com o token dele. A comparação agora ignora a caixa. Linux e macOS não eram afetados

### Changed

- **Sandbox do banking em `api.sandbox.kobana.com.br`** — o host `api-sandbox.kobana.com.br` deixou de ser usado por `--env sandbox`
- **Skills do Gateway Bancário com o prefixo do produto** — `kobana-admin`, `-charge`, `-data`, `-edi`, `-financial`, `-mailbox`, `-payment`, `-security`, `-transfer` e `-v1` viraram `kobana-banking-*`, como `kobana-billing` e `kobana-finance` já seguiam o nome do produto. Quem copiou as skills antigas para a pasta do agente precisa trocá-las. A nova skill `kobana-banking` é um mapa curto que aponta, pela tarefa, para a skill de domínio certa

### Added

- **`kobana --help` termina com "Saiba mais"** ("Learn more", "Más información"), como o `gh`: como pedir ajuda de qualquer comando e o link do manual no site, no idioma do CLI
- **Site `cli.kobana.com.br`** (`user-docs/`, Docusaurus em pt-BR, en e es) — guia de uso e **manual de todos os comandos, gerado do binário** (`npm run gen-manual`; o CI falha se estiver desatualizado)

## [0.12.1] - 2026-11-04

### Security

- **`.env` do projeto podia desviar o token para um proxy** — o `.env` do diretório atual ainda podia definir `KOBANA_ENVIRONMENT` e as variáveis de proxy (`http_proxy`, `HTTP_PROXY`, `HTTPS_PROXY`, `ALL_PROXY`, `NO_PROXY`). Com `KOBANA_ENVIRONMENT=development`, banking, inbox e kadu passam a hosts `http://localhost`, e com `http_proxy` o reqwest manda a requisição inteira, com o `Authorization: Bearer`, ao proxy em texto claro. Um `KOBANA_BANKING_TOKEN` de produção exportado no shell vazaria assim ao rodar qualquer comando dentro de um repositório de terceiros, sem aviso. Agora essas variáveis também são ignoradas (com aviso) quando vêm do `.env` do diretório atual, e o CLI nomeia no stderr as variáveis que esse arquivo definiu
- **Token sem ambiente não vai em texto claro sem `--env`** — `KOBANA_<PRODUTO>_TOKEN` e um `KOBANA_CREDENTIALS_FILE` sem `environment` valem para qualquer ambiente, então um token de produção seguia o CLI até um host `http://`. Agora só vão para um host sem HTTPS quando `--env development` é passado na linha de comando (erro de autenticação, código 2, caso contrário); credenciais salvas pelo `auth login` e arquivos com `environment` não mudam, porque já são de um ambiente

### Changed

- **`.env` da pasta de configuração carrega antes do `.env` do projeto (incompatível)** — a ordem era a inversa, e um `.env` de um repositório vencia o seu. Agora o seu vence; uma variável já definida no ambiente continua vencendo os dois
- **`KOBANA_CREDENTIALS_FILE` sem `environment` vale só para produção (incompatível)** — antes valia para qualquer ambiente. Um arquivo gerado por `auth export` traz o campo e não muda

## [0.12.0] - 2026-11-03

### Changed

- **Comandos pelo nome, sem o método que repete a rota** — um recurso que só lê (`banking me`, `billing organization`, `dashboards settings`, `banking userinfo`, `finance cash-flow`) roda pelo próprio nome, e uma ação cujo nome já é um verbo roda sem o verbo HTTP (`banking mailbox entries email activate`, `banking webhook-deliveries resend`, `dashboards builder tools create-page`). A forma antiga (`me get`, `activate update`, `create-page create`) continua valendo, fora da ajuda. Um `delete` nunca fica implícito e um nome que é substantivo (`builder draft`) mantém o método
- **`banking edi edi-boxes` virou `banking edi boxes`** — um segmento que repete o prefixo do pai perde o prefixo; o nome antigo continua respondendo
- **`kobana schema banking.me`** — o schema também aceita o caminho sem o método, para os comandos acima

### Added

- **Identificadores do caminho como argumentos** — `kobana banking bank-billets get 123`, `kobana banking bank-billets cancel 123`, `kobana banking charge pix commands get PIX_UID UID` (na ordem da rota). `--params '{"id": "123"}'` continua valendo; quando os dois aparecem, o argumento vence
- **Nomes em português no banking** — `boletos` (`bank-billets`), `clientes` (`customers`), `pagamentos` (`payments`) e `transferencias` (`transfers`) respondem como apelidos

## [0.11.0] - 2026-11-03

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **`KOBANA_CREDENTIALS_FILE` exige `product` (incompatível)** — um arquivo de credenciais sem o campo `product` é recusado com erro de autenticação (código 2), que pede o campo ou um arquivo gerado por `kobana <produto> auth export`. Antes, o arquivo sem `product` valia para todos os produtos
- **Erro de uso sai com 3, não 2 (incompatível)** — uma linha de comando inválida (comando ou opção desconhecida, argumento faltando) saía com 2, o mesmo código do erro de autenticação. Agora sai com 3, o erro de validação, como já dizia a especificação. `kobana help banking nope` passa pelo mesmo caminho de `kobana banking nope` (mensagem e sugestão no stderr, código 3), em vez de um JSON na saída padrão; um comando incompleto (`kobana banking`) mostra a ajuda e sai com 3
- **Listagens que estavam escondidas (incompatível)** — uma coleção ao lado da rota de item dela virava `get`, e o `get` de um item na mesma pasta sumia. Agora a coleção é `list` e o item é `get`: `banking charge pix commands list|get`, `banking financial accounts commands list|get`, `banking imports list|get` e `billing proposals items list|get`. Em `banking imports` e `billing proposals items`, o `get` era a listagem e agora lê um item (`id`/`item_id` em `--params`); use `list` para listar
- **Helpers seguem as opções globais (incompatível no dry-run do `+cancelar-lote`)** — `+emitir`, `+cobrar` e `+cancelar-lote` imprimiam a resposta crua: `--output-format`, `--fields`, `--output` e `--verbose` não faziam nada, `--idempotency-key` era ignorado (sempre uma chave nova) e `--params`/`--json` eram descartados, embora aparecessem no `--help`. Agora a resposta passa pela mesma saída dos comandos dinâmicos e o `--dry-run` tem o mesmo formato (método, URL, `headers`, `idempotency_key`, `content_type`); o do `+cancelar-lote` é uma lista com um relatório por requisição, no lugar de `{"action":"cancel_billets",…}`. `--json` acrescenta ao corpo de `+emitir` e `+cobrar` os campos que os flags não definem (um flag vence a mesma chave em `--json`); `--params` e `--file` (e `--json` no `+cancelar-lote`) são recusados com erro de validação

- **Helpers dentro do `banking` (incompatível)** — `+emitir`, `+cancelar-lote` e `+cobrar` usam APIs do Gateway Bancário e agora ficam no produto: `kobana banking +emitir`, `kobana banking +cancelar-lote` e `kobana banking +cobrar`. As formas `kobana +emitir`, `kobana +cancelar-lote` e `kobana +cobrar` foram removidas

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **O refresh token podia ir para outro servidor** — a renovação usava a Conta Kobana do momento, e `KOBANA_ACCOUNT_URL` (inclusive vinda de um `.env` de um repositório de terceiros) desviava o refresh token salvo para qualquer endereço, sem aviso. As credenciais agora guardam o servidor que emitiu o token (`issuer`) e a renovação vai sempre para ele. Credenciais salvas antes renovam na Conta Kobana padrão do ambiente; quem fez login por um `KOBANA_ACCOUNT_URL` próprio precisa entrar de novo uma vez

- **`+cobrar` montava um corpo que a API recusa** — o documento do pagador ia em `payer.document` (o campo é `payer.document_number`) e faltava o vencimento, que a API exige. Agora `--vencimento` (data e hora ISO 8601) é obrigatório, e `--nome` e `--cpf-cnpj` vêm juntos ou não vêm
- **Helpers trocavam número inválido por 0** — `kobana banking +emitir --valor 150,50` emitia um boleto de R$ 0,00 e `--carteira zz` ia como carteira 0. `--valor` e `--carteira` de `+emitir` e `--valor` de `+cobrar` agora saem com erro de validação (código 3) quando não são um número positivo; a mensagem lembra que o separador decimal é o ponto
- **Parâmetro de rota preenchido com o valor de outro** — quando faltava um `*_uid`/`*_id` em `--params`, o CLI usava `uid` ou `id` no lugar, mesmo quando esse era outro parâmetro da mesma rota: `kobana banking charge pix commands get --params '{"uid":"CMD"}'` montava `/v2/charge/pix/CMD/commands/CMD`. A reserva agora só vale quando não é ela própria um parâmetro da rota (senão o erro aponta o que falta), e a chave usada sai da query (`charge pix cancel --params '{"uid":"P1"}'` mandava também `?uid=P1`). O exemplo de registros de uma entidade no README e na skill `kobana-dashboards` passou a usar `entities records list`
- **Identificador com `/` ou `..` chegava a outra rota** — `--params '{"id":"1/cancel"}'` em `bank-billets get` virava `GET /v1/bank_billets/1/cancel`, e `{"id":".."}` era normalizado para `/v1/`. Parâmetros de rota agora precisam ser um único segmento: `/`, `\`, `.` e `..` são recusados com erro de validação, junto com `?`, `#`, `%` e caracteres de controle
- **`+cancelar-lote` não validava os ids** — `--ids "../../v2/charge/pix/x,,a?b"` era aceito e cada id ia direto para o caminho. Agora cada id passa pela mesma validação dos parâmetros de rota antes de qualquer requisição, e entradas vazias (`1,,2`, vírgula no fim) são descartadas
- **`+cancelar-lote` saía com 0 mesmo quando tudo falhava** — os erros iam para o array de saída e o comando terminava com sucesso. Quando algum cancelamento falha, a saída agora é um erro da API (código 1, `"N de M cancelamentos falharam"`) com o resultado de cada id em `error.details`; o `code` é o status HTTP da primeira falha
- **Logout apagava a chave de criptografia de todos os diretórios** — a entrada do keyring (`kobana-cli` / `encryption-key`) era uma só para todos os `KOBANA_CONFIG_DIR`, e o logout a apagava quando o diretório da vez não tinha mais credenciais: `KOBANA_CONFIG_DIR=/tmp/x kobana billing auth logout` deixava as credenciais do diretório padrão impossíveis de decifrar. Cada diretório agora tem a sua entrada no keyring (`encryption-key-<hash do caminho>`), e o logout apaga só a dela e o `.key` do diretório. A entrada antiga, compartilhada, continua sendo lida para as credenciais gravadas antes, nunca é apagada, e deixa de ser usada na próxima gravação. Um `.key` existente tem precedência sobre o keyring, para um diretório cifrado com ele não ficar ilegível quando aparece uma chave no keyring
- **`auth login --verbose` imprimia os tokens** — o corpo da resposta do token ia inteiro para o stderr, com `access_token` e `refresh_token`. Agora eles (e `id_token`) aparecem cortados nos 8 primeiros caracteres, como o `code`, o `code_verifier` e o `client_secret` da requisição
- **`KOBANA_ENVIRONMENT` inválido virava produção** — `KOBANA_ENVIRONMENT=sandbx` mandava testes e logins para produção sem aviso. Valores que não são `production`, `sandbox` ou `development` agora saem com erro de validação (código 3), como o `--env` já fazia
- **`kobana --json '{}' update` dava panic** — o `--json` do `update` divide o nome com o `--json <JSON>` global, que chegava a ele como string. Agora isso é um erro de validação (código 3) que aponta `kobana update --json`
- **`--output-format` inválido só era recusado depois da requisição** — `--output-format xml` num `create` criava o registro e só então saía com erro. O valor agora é conferido na leitura dos argumentos, antes de qualquer requisição
- **`--page-all` ignorava `--output`** — as páginas iam sempre para a saída padrão. Agora vão para o arquivo de `--output`, criado só quando chega a primeira página (uma falha antes disso não apaga um arquivo existente)
- **`--page-all` parava cedo com `per_page` em string** — com `--params '{"per_page":"20"}'` o tamanho da página era lido como 50, e a primeira página, de 20 itens, parecia a última. `per_page` agora vale como número ou como texto numérico
- **`kobana update` não conferia o binário** — o `install.sh` confere o SHA-256 que o GitHub publica para cada arquivo da release (`digest`), mas o `kobana update` instalava o download sem checar. Agora compara antes de substituir o executável e cancela a atualização quando o hash não bate ou não foi publicado
- **`--lang` aceitava qualquer valor** — `--lang fr` virava inglês sem aviso. Agora só `pt`, `en` e `es` são aceitos, como o `--env` faz com os ambientes
- **`KOBANA_CREDENTIALS_FILE` valia para todos os produtos** — os campos `product` e `environment` do arquivo eram ignorados: um arquivo com o token do banking fazia `billing auth status` dizer `authenticated: true` e as chamadas do billing mandavam o token do banking, qualquer que fosse o `--env`. O arquivo agora só vale para o produto que ele indica em `product` e para o `environment` dele (sem o campo, qualquer um); para os outros, o CLI segue para as credenciais salvas
- **`auth export` não seguia a mesma prioridade nem renovava** — o `export` olhava a variável do produto e as credenciais salvas, pulando o `KOBANA_CREDENTIALS_FILE`: com o arquivo definido e nada salvo, `status` dizia autenticado e `export` falhava com "Nenhuma credencial salva", sem a dica de login. E imprimia o `access_token` vencido como estava. Agora o `export` usa o mesmo resolvedor das chamadas à API: mesma ordem (variável, arquivo, salvas), mesma renovação, a mesma dica quando nada está configurado, e diz a origem em `source` (`file` traz o caminho do arquivo)
- **`auth status` escondia erros e afirmava demais** — qualquer falha ao ler as credenciais salvas (arquivo corrompido, chave que não decifra) aparecia como "nenhuma autenticação configurada… rode login", e `KOBANA_CREDENTIALS_FILE=/nao/existe` dava `authenticated: true`. Agora "não configurado" só aparece quando não há nada configurado; um arquivo de credenciais ou credenciais salvas que não se deixam ler dão `authenticated: false` com o erro em `error`, o mesmo que as chamadas à API dariam
- **`--client-secret` e `KOBANA_CLIENT_SECRET` fora do prometido** — o client credentials só era usado com os dois flags juntos; `--client-secret` sozinho, ou id e secret por variável de ambiente, iam para o login pelo navegador com o secret, em qualquer produto, e esse token nunca renovava (o refresh não manda o secret, que não é salvo). Agora flag e variável escolhem o fluxo do mesmo jeito: com secret é client credentials, só no `banking` e com client ID (`--client-id` ou `KOBANA_CLIENT_ID`); o login de uma pessoa (PKCE) não manda secret. As requisições de token, renovação e client credentials usam o mesmo cliente HTTP da descoberta de escopos, com `User-Agent`, `Accept: application/json` e timeout
- **Renovação concorrente do token** — dois comandos ao mesmo tempo com o token vencido gastavam o mesmo refresh token; com rotação ou detecção de reuso, o segundo falhava e a família de tokens podia ser revogada. A renovação agora é feita sob uma trava de arquivo (`credentials-<produto>-<ambiente>.lock`), e quem esperou relê as credenciais que o outro salvou
- **Dica de login em ambiente sem login** — `kobana kadu auth status --env sandbox` e os comandos do kadu em sandbox mandavam rodar `kobana kadu auth login`, que então falhava porque o kadu não tem sandbox. Sem credenciais, a mensagem agora segue o que o ambiente oferece: o erro do próprio ambiente quando o produto não existe nele, e só a variável do token quando ele existe mas não tem login pela Conta Kobana
- **`--dry-run` mexia nas credenciais** — o dry-run resolvia o token por completo: podia renovar pela rede, regravar o arquivo de credenciais e escondia erros de decifração. Como ele não envia nada nem mostra o `Authorization`, agora não lê credenciais
- **Chave em texto puro legível por um instante** — o `.key` e os arquivos de credenciais eram gravados e só depois restritos a `0600`, ficando legíveis pela umask nesse intervalo. Agora nascem com `0600` (e um arquivo existente é restrito antes de receber o conteúdo)

## [0.10.3] - 2026-11-02

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **Aviso de versão nova em todos os comandos** — o aviso "Nova versão disponível… Rode `kobana update`" (no stderr, com a versão consultada no máximo uma vez por dia) agora aparece também em `kobana <produto> auth …`, `kobana help` e `kobana schema`, e não só nas chamadas à API. Ficam de fora `kobana update`, que já informa a versão, e `kobana completions`, que os shells carregam ao iniciar

## [0.10.2] - 2026-11-02

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **Mensagem dos erros do kadu** — erros no formato `{"error": {"code", "message"}}` mostravam "erro desconhecido"; agora mostram a mensagem que a API mandou

## [0.10.1] - 2026-11-02

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **Página de retorno do login com a marca Kobana** — a aba que abre depois de autorizar o acesso no navegador agora segue o branding (fundo preto, verde-limão, Syne e Work Sans, a cegonha da marca ilustrada) no idioma do CLI. Os erros (autorização negada, retorno inválido) usam o mesmo layout, em roxo, com o código e a descrição do erro

## [0.10.0] - 2026-11-02

### Added

- **Login em qualquer produto** — `kobana <produto> auth login` (`kobana billing auth login`, `kobana kadu auth login`…) mostra os escopos que o produto publica no `/.well-known/oauth-protected-resource` do seu host MCP, lidos na hora (o `kadu`, que ainda não publica o documento, usa o catálogo da Conta Kobana filtrado por `kadu/`). Depois vêm os níveis de acesso, `read`, `write`, `delete`, `import` e `export`, que valem para todos os recursos escolhidos. O token sai da Conta Kobana com o `resource` do produto, então o `aud` é a API dele, e é renovado sozinho com o refresh token quando vence
- **Token por produto em variável de ambiente** — `KOBANA_BANKING_TOKEN`, `KOBANA_FINANCE_TOKEN`, `KOBANA_BILLING_TOKEN`, `KOBANA_INBOX_TOKEN`, `KOBANA_DUNNING_TOKEN`, `KOBANA_DASHBOARDS_TOKEN` e `KOBANA_KADU_TOKEN` (ou `KADU_TOKEN`), com prioridade sobre tudo
- **`auth status`, `auth export` e `auth logout` por produto** — `kobana <produto> auth status|export|logout`

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **O login usa a Conta Kobana** (`account.kobana.com.br`, `account.sandbox.kobana.com.br`; a kobana-app local em development) no lugar de `app.kobana.com.br`; `KOBANA_ACCOUNT_URL` troca o endereço. Os escopos do `banking` passam a ser os publicados por ele (`banking/charge.bank_billets`…), e não mais a lista embutida no CLI
- **Credenciais salvas por produto e ambiente** (`credentials-<produto>-<ambiente>.enc`). O `credentials.enc` das versões anteriores continua valendo como credencial do `banking`
- **`auth` dentro do produto** — `kobana <produto> auth login|logout|status|export`, no formato `kobana <produto> <comando>` de todo o CLI. `--client-id`/`--client-secret` (client credentials) só valem para o `banking`

### Removed

- **`kobana auth …`** (incompatível) — use `kobana <produto> auth …`; o antigo `kobana auth login` equivale a `kobana banking auth login`
- **`KOBANA_TOKEN`** (incompatível) — o mesmo token ia para qualquer produto chamado. Use a variável do produto (`KOBANA_BANKING_TOKEN`, `KOBANA_FINANCE_TOKEN`…)

### Security

- **`rustls` 0.23.46** — fecha quatro alertas do Dependabot (2 moderados, 2 baixos) na pilha TLS por onde passam todas as requisições

## [0.9.0] - 2026-11-02

### Added

- **`kadu`: repositórios de código** — `kobana kadu sources list|create|get|update|delete|check`: repositórios git que uma tarefa lê numa cópia clonada a cada execução (`task.sources`). O `create` recebe `{"name", "repository": "owner/repo", "ref"}`; sem o GitHub App da organização no repositório, a resposta traz `deploy_key_public_key` para cadastrar como Deploy Key somente leitura, e `check` verifica o acesso e grava `access_status`. Spec e traduções do `kadu` atualizadas a partir do `main` do kadu, que traz também `usage performance` (`GET /v1/usage/performance`)
- **`kadu`: volumes** — `kobana kadu volumes list|create|get|update|delete`, mais `volumes files` (índice de arquivos do volume) e `volumes syncs` (o que cada execução montou e gravou). Spec e traduções do `kadu` renovadas a partir do `main` do kobana-agent-kadu
- **Arquivos em `--file campo=caminho`** — os endpoints que recebem `multipart/form-data` passam a funcionar pelo CLI: `kobana inbox emails create --file file=./mensagem.eml --json '{"inbox_id": "…"}'` injeta um `.eml` bruto, e o mesmo vale para `finance attachments create`, `billing certificates create`, `banking discharges create` e as importações do banking. Cada `--file` é uma parte do formulário, os campos de `--json` viram partes de texto, e o tipo vem da extensão (`.eml` → `message/rfc822`). Um endpoint que só recebe formulário manda o `--json` como formulário mesmo sem arquivo; `--file` num endpoint de JSON é recusado antes de enviar. O `--dry-run` mostra `content_type` e `files`
- **`kadu`: versões e consolidação de memórias** — `kobana kadu memories versions` (histórico, mais nova primeiro, `current: true` na vigente), `memories rollback` (`{"version": N}` grava uma versão nova com aquele conteúdo; o histórico fica inteiro), `memories consolidate create` (consolida as memórias das execuções terminadas de um período, com `task_id` opcional; `{"dry_run": true}` só conta) e `executions consolidate-memories` (uma execução). A memória traz `current_version` e `last_change`, e `usage get` ganhou `by_kind`, que separa execuções do agente, conversas e consolidação de memórias
- **`kadu`: servidores MCP da organização** — `kobana kadu mcp-servers list|create|get|update|delete`
- **`organization get|update` em `billing`, `dashboards`, `dunning`, `finance` e `inbox`** — a organização do token (`GET`/`PATCH /v1/organization`), no singular, sem id e sem listagem, como no `kadu`. `dunning`, `finance` e `inbox` ganham o recurso agora; em `billing` e `dashboards` ele existia como `organization list`, que segue como alias oculto. O `update` só muda o perfil que o tenant controla: nome, e-mail e telefone são espelho da Conta Kobana e saíram do corpo. Specs e traduções desses cinco produtos atualizadas a partir do `main` de cada app (o `inbox` deixou de exigir mTLS na spec)

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **`dashboards`: ações do builder, do portal e das fontes de dados com nome de verbo** — `builder test-action|test-form|encrypt-secret|upload-og-image`, `portal-settings verify-sender` e um só `data-sources create` (com `kind: openapi|mcp|database`) no lugar de `builder action-runs|form-submissions|secrets|og-image`, `portal-settings sender-identity` e `data-sources openapi|mcp|database` (spec renovada). Os comandos antigos saem do `--help` mas continuam rodando, pelas rotas descontinuadas
- **Operação descontinuada sai do `--help` mas continua rodando** — um endpoint com `deprecated: true` na spec não aparece mais na lista de comandos (o substituto aparece), mas a linha antiga segue funcionando e o `kobana schema` informa `deprecated`. Primeiro caso: `billing usage credits daily`, substituído por `billing usage credits publish` (spec do `billing` renovada)
- **POST numa sub-rota vira ação do recurso** — um `POST` único num caminho abaixo de outra rota passa a ser um comando do recurso pai com o nome do segmento, como já acontecia depois de um id: `inbox inboxes recipients remove`, `billing holidays sync`, `billing plans bulk-archive`, `dunning tasks bulk-assign`, `dashboards workspaces import`, `dashboards builder publish`, `finance automatic-rules reorder`, `kadu memories consolidate`, `banking bank-billets cancel-all` e outros (53 comandos em todos os produtos). O nome antigo, com `create` no fim, continua funcionando como subcomando oculto (e em `kobana schema`), então scripts existentes não quebram
- **`kadu`: a organização é só a do token** (incompatível) — `kobana kadu organization get` e `organization update` (`GET`/`PATCH /v1/organization`), no singular e sem id, no lugar de `organizations list|get|update`. Não há mais listagem de organizações. As instalações do bot do Slack entram como `organization slack-installations list|update|delete`, só com o id da instalação. Spec e traduções do `kadu` atualizadas
- **GET de um registro só vira `get`** — uma rota sem id e sem paginação cuja resposta é `{ data: { … } }` (objeto, não lista) é um singular e agora se chama `get`: `me get` (`banking`, `inbox`, `dunning`, `kadu`), `kadu organization get`, `kadu repository get`, `kadu usage get`, `inbox usage cost get`/`usage summary get`, `finance cash-flow get` e os `aggregates get` do `finance`, `dunning metrics recovery get`. O nome antigo, `list`, continua respondendo como alias oculto (inclusive em `kobana schema`), então scripts existentes não quebram

### Removed

- **mTLS no `inbox`** — a API do Inbox deixou de usar mTLS em 31/10/2026, e o CLI não pede mais certificado de cliente: `KOBANA_INBOX_CLIENT_CERT` não é lida, e o aviso em stderr a cada chamada sem ela some. O suporte genérico (`client_cert_env`, `KobanaClient::with_client_cert`) continua para um produto que precise

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **Singular com envelope em `$ref`** — a inferência do `get` agora segue o `$ref` local da resposta (`#/components/schemas/OrganizationResponse`), como publicam `billing`, `dashboards` e `finance`: `me get`, `organization get`, `settings get`, `usage get` e os demais singulares desses produtos deixam de aparecer como `list` (alias oculto mantido). Um singular ao lado de uma rota de item (`dashboards data-purges` e `data-purges get <id>`) segue `list`, para não esconder o `get` por id

## [0.8.0] - 2026-11-01

### Added

- **Agentes e skills de IA no `finance`** — `kobana finance ai-agents` (com `triggers` e o `token` do gatilho) e `kobana finance ai-skills`
- **Produto `kadu` (Agente Kadu)** — `kobana kadu <recurso> <metodo>` fala com a API v1 do Kadu (`api.kadu.ia.br`): `tasks` (`run`, `readiness`, `endpoint`), `executions` (`cancel`, `continue`, `logs`, `events`, `todos`, `search`), `environments`, `secrets`, `schedules`, `files`, `memories`, `webhooks`, `webhook-deliveries`, `repository`, `usage` e o restante da API. Token RS256 da Conta Kobana com `aud=https://api.kadu.ia.br`; sem sandbox, e `--env development` vai para `localhost:3030/api`. Skill `kobana-kadu`

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **`--page-all` em rotas paginadas por cursor** — rotas que declaram o parâmetro `cursor` (`finance`, `inbox`, `kadu`) agora seguem `meta.next_cursor` até ele acabar. Antes o CLI mandava `page`/`per_page`, que essas APIs ignoram, e parava na primeira página sem avisar

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **Specs de todos os produtos atualizadas** com o `main` de cada repositório, e traduções en/es refeitas. As APIs passaram a exigir um nível de acesso por operação — `read`, `write`, `delete`, `import`, `export` ou `all`, e um não vale por outro: `DELETE` exige `delete`, importação em volume exige `import` e exportação em volume exige `export`. Um token emitido antes precisa ser emitido de novo com esses níveis
- **Comandos que mudaram porque a rota mudou** (incompatível):
  - `billing`: exclusão em lote de `nfes`, `plans`, `products` e `proposals` é `bulk delete` (`DELETE /v1/<recurso>/bulk`), no lugar de `bulk-delete`; desarquivar grupo de produtos é `product-groups unarchive`; cancelar item de mudança de assinatura é `subscription-item-changes cancel`; arquivar plano ganhou `plans archive`
  - `dunning`: exclusão em lote de `people` e `charges` é `bulk delete` (`DELETE /v1/<recurso>/bulk`), no lugar de `bulk-archive create`; encerrar campanha é `negotiation-campaigns end`; `negativations`, `protests` e `tasks` não têm mais `delete` — use `remove`, `cancel` e `update` com `status: cancelled`
  - `dashboards`: o expurgo é `data-purges delete` (`DELETE /v1/data_purges`), no lugar de `data-purges create`
  - `inbox`: remover destinatário é `inboxes recipients remove create` (`POST /v1/inboxes/{id}/recipients/remove`), no lugar de `recipients delete`
  - `finance`: desvincular anexo é `attachments unlink` (`POST /v1/attachments/{id}/unlink`), no lugar do `DELETE` em `attachments links`
- **Rotas ainda em promoção**: no lançamento, `dashboards data-purges delete` e as exclusões em lote do `billing` (`bulk delete`) respondem `405` em produção até esses apps serem promovidos com as rotas novas

## [0.7.0] - 2026-10-28

### Added

- **Workspace no `dunning`** — a Régua de Cobrança passou a ter workspaces: `kobana dunning workspaces list` lista os que o token alcança, e todo comando de dados aceita o cabeçalho `X-Workspace-Id`, preenchido a partir de `KOBANA_WORKSPACE_ID` quando `--params` não o traz (como no `finance` e no `dashboards`). Opcional enquanto a organização tem um workspace só; com vários, a API responde `400 WORKSPACE_REQUIRED` sem ele

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **Specs da Régua de Cobrança, do Faturamento Automático e do Dashboard Mágico atualizadas** com o `main` de cada app — a do dunning ganha o workspace; as outras duas, só textos revisados. Traduções en/es refeitas para todos os produtos

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **`--env sandbox` em `inbox` e `dashboards`** — os dois produtos não têm sandbox, e o CLI mandava as requisições para hosts que não existem. Agora termina com erro pedindo `--env production`, em vez de cair em produção sem avisar
- **Specs do Inbox e do Dashboard Mágico** não listam mais o servidor de sandbox

## [0.6.1] - 2026-10-27

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **Specs do Gateway Bancário atualizadas** com o `kobana-api-specs` atual — mesmas operações, textos revisados
- **Traduções do Gateway Bancário completas** — as descrições em inglês e espanhol agora vêm dos arquivos `.en.json`/`.es.json` que o `kobana-api-specs` mantém ao lado de cada spec (os mesmos de que as docs são geradas), e cobrem todos os endpoints da v1 e da v2. Antes vinham de um snapshot das docs que deixava em português os endpoints novos ou renomeados (`financial companies`, `mailbox entries`, `data people` e outros)

## [0.6.0] - 2026-10-27

### Added

- **Script de instalação** — `curl -fsSL https://raw.githubusercontent.com/universokobana/kobana-cli/main/scripts/install.sh | bash` baixa o binário da plataforma para `~/.kobana/bin`, confere o SHA-256 publicado na release e cria o link `~/.local/bin/kobana`, com banner e saída no estilo do instalador do Slack CLI. Fala português, inglês ou espanhol conforme o idioma do sistema (ou `KOBANA_LANG`). Aceita uma versão (`| bash -s -- v0.5.1`), `KOBANA_INSTALL_DIR`, `KOBANA_BIN_DIR` e `NO_COLOR`

- **CLI em português, inglês e espanhol** — ajuda, mensagens, erros, perguntas do `kobana auth login` e a página de retorno do login seguem o idioma do sistema (`LC_ALL`, `LC_MESSAGES`, `LANG`, depois o do sistema operacional), ou o de `KOBANA_LANG` ou `--lang pt|en|es`. As descrições dos endpoints no `--help` e no `kobana schema` vêm traduzidas das specs que cada produto publica nas suas docs (`specs/i18n/`, geradas por `scripts/build-spec-translations.rb`). Inclui os textos do próprio clap (`Uso:`, `Opções:`, erros de argumento) e um subcomando `kobana help <comando>` próprio
- **`Accept-Language`** em toda requisição, para as APIs que traduzem as próprias mensagens responderem no mesmo idioma

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **`kobana update` por um link simbólico** — o binário instalado pelo script é chamado por `~/.local/bin/kobana`; o update substituía o link em vez do binário. Agora resolve o caminho real antes

## [0.5.1] - 2026-10-26

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **Coleções sob um recurso pai viravam `get`** — um `GET` com parâmetro de caminho era sempre `get`, então `GET /webhooks/{id}/deliveries` (a lista) e `GET /webhooks/{id}/deliveries/{delivery_id}` (uma entrega) disputavam o mesmo nome e um dos dois sumia. Agora um `GET` que não termina em parâmetro e aceita paginação (`page`, `per_page`, `cursor`, `limit`) é `list`; recursos singulares sob um pai (`companies fiscal-profile`, `balances latest`) continuam `get`
  - **BREAKING:** listagens que se chamavam `get` passam a `list` — `banking financial accounts balances`, `statement-transactions`, `statement-transactions imports` e `statement-transactions syncs`; `billing customers statement` e `customers users`; `dashboards entities records`, `entities tenant-syncs`, `portal-users activity timeline` e `webhooks deliveries`; `dunning people contact-points` e `webhook-endpoints deliveries`; `finance financial-accounts balances`
  - Voltaram comandos que estavam inacessíveis: `banking financial accounts balances get`, `statement-transactions imports get` e `statement-transactions syncs get` (agora leem **um** item); `billing customers users get` e `billing nfes requests list`; `dashboards data-sources logs list`, `entities logs list` e `entities records get`; `inbox webhooks deliveries list`
- **Exemplos de `payables aggregates`** no README e na skill do `finance` — o comando é `payables aggregates list`

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- Specs do `dunning` e do `dashboards` atualizadas: a descrição da API do dunning fala no access token da Conta Kobana, e os resumos ambíguos do dashboards foram corrigidos

## [0.5.0] - 2026-10-26

Seis produtos no mesmo binário: Gateway Bancário (`banking`), Inbox Autônomo (`inbox`), Faturamento Automático (`billing`), Financeiro Inteligente (`finance`), Régua de Cobrança (`dunning`) e Dashboard Mágico (`dashboards`).

### Added

- **Produto `dunning` (Régua de Cobrança)** — `kobana dunning <recurso> <metodo>`, com clientes, cobranças, réguas, templates, notificações, acordos, disputas, negativações, protestos, tarefas, importações/exportações e webhooks. Spec OpenAPI v1 embutida (67 paths)
- **Produto `dashboards` (Dashboard Mágico)** — `kobana dashboards <recurso> <metodo>`, com fontes de dados, entidades, workspaces, portal do cliente, builder de páginas, backups e webhooks. Spec OpenAPI v1 embutida (153 paths)
- Skills `kobana-dunning` e `kobana-dashboards`
- **Parâmetros de cabeçalho** — cabeçalhos declarados na spec (como `X-Workspace-Id`) são passados em `--params` e enviados como cabeçalho, fora da query string. `KOBANA_WORKSPACE_ID` preenche o `X-Workspace-Id` do `finance` (obrigatório) e do `dashboards`. O `--dry-run` passa a mostrar os cabeçalhos e `kobana schema` os lista em `header_params`
- **Produto `billing` (Faturamento Automático)** — `kobana billing <recurso> <metodo>`, com assinaturas, planos, produtos, faturas, NF-e, propostas, cupons, pagamentos e contas de faturamento. Spec OpenAPI v1 embutida (173 paths)
- **Produto `finance` (Financeiro Inteligente)** — `kobana finance <recurso> <metodo>`, com contas financeiras, lançamentos, contas a pagar e receber, fluxo de caixa, conciliação e classificação. Spec OpenAPI v1 embutida (45 paths)
- Skills `kobana-billing` e `kobana-finance`
- **Produto `inbox` (Inbox Autônomo)** — `kobana inbox <recurso> <metodo>`, com workspaces, inboxes, e-mails, agentes, agent runs, webhooks (incluindo entregas e replay) e system events. Spec OpenAPI v1 embutida
- **Suporte a mTLS** — `KobanaClient::with_client_cert` apresenta um certificado de cliente no handshake TLS. A API do Inbox fica atrás de mTLS terminado no edge; aponte `KOBANA_INBOX_CLIENT_CERT` para um PEM com a cadeia e a chave privada. Sem ele o CLI avisa em stderr e segue (o dry-run não avisa, já que não faz requisição)
- Skill `kobana-inbox` documentando os recursos e as credenciais próprias do produto

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **Specs atualizadas para as versões atuais das APIs** — `banking` v1 (67 paths) e v2 (158; novos `admin certificates`, `admin commands`, `data people`, `financial companies`, `financial statement-categories`, sincronização e resumo de extrato), `billing` (190; `late-fee-policies`, `bank-accounts`, `pix-keys`, `holidays`, `banks`, `credit-purchases`, `usage credits`, `me`), `finance` (55; `custom-classifiers`, `fiscal-documents`, `financial-accounts balances`, `me`) e `inbox` (31; `workflow-runs`, `secrets`, `models`, `usage`, `agents versions`, `me`). Os produtos fora do `banking` agora autenticam com token RS256 emitido pela Conta Kobana (`account.kobana.com.br`)
- **BREAKING (`finance`):** toda rota exige o cabeçalho `X-Workspace-Id` — defina `KOBANA_WORKSPACE_ID`
- **BREAKING (`banking`):** parâmetros de path renomeados na v2 — `entry_id` → `entry_uid` em `mailbox entries`, `id` → `uid` em `financial accounts` e nos `commands` de Pix e contas. `entry_uid` ainda aceita `uid`/`id` pelo alias; nos demais, passe `uid` em vez de `id`
- **Removido (`billing`):** `proposal-templates set-default`, que saiu da API
- **BREAKING: comandos agora exigem o produto** — a sintaxe mudou de `kobana <servico> <recurso> <metodo>` para `kobana <produto> <servico> <recurso> <metodo>`. A API original da Kobana passou a ser o produto Gateway Bancário (`banking`), então `kobana charge pix list` vira `kobana banking charge pix list` e `kobana v1 bank-billets list` vira `kobana banking v1 bank-billets list`
- **BREAKING: a versão da API saiu do comando** — `kobana banking v1 bank-billets list` vira `kobana banking bank-billets list` e `kobana inbox v1 emails list` vira `kobana inbox emails list`. A versão é resolvida a partir da spec e continua na URL da requisição; os domínios do v2 (`charge`, `payment`, …) seguem inalterados, porque são domínios e não versões. As specs de um produto passam a ser mescladas em uma árvore só
- **BREAKING: `kobana schema <endpoint>`** exige o produto e não aceita mais a versão: `kobana schema banking.charge.pix.create`, `kobana schema banking.bank-billets.list`. Caminhos com versão recebem um erro explicando a mudança e sugerindo o caminho novo. A saída de `kobana schema --list` passa a ser agrupada por produto

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **Descrições de recursos vazando entre produtos** — o texto de ajuda era mapeado só pelo nome do recurso, então `kobana billing payments` exibia "Pagamentos (unificado)" e `kobana finance transfers` exibia "Transferências (unificado)", ambos do Gateway Bancário. Agora o mapa é chaveado por `(produto, recurso)`
- **Panic na inicialização em paths de ação com mais de um verbo HTTP** — `/v2/admin/connections/{uid}/associations` (POST+DELETE), os canais de `/v2/mailbox/entries/{entry_id}/*` e `/v1/inboxes/{id}/recipients` geravam o mesmo nome de subcomando duas vezes, e o clap aborta nesse caso. Isso quebrava `kobana completions <shell>` e o `--help` desses recursos. Agora a ação vira um nó de recurso e cada verbo recebe seu método (`inboxes recipients create` / `... delete`)
- **User-Agent** — as requisições se identificavam como `kobana-cli/0.1.0` em qualquer versão; agora enviam a versão real

### Internal

- **Registro de produtos orientado a dados** (`crates/kobana-cli/src/product.rs`) — hosts, specs embutidas e layout de serviços de cada produto passam a ser uma entrada em `REGISTRY`. Adicionar um produto agora é adicionar uma spec em `specs/` e uma entrada na tabela; nenhum outro módulo do CLI conhece produtos
- **URL base por produto** — `Environment::base_url()` (que fixava `api.kobana.com.br`) foi removido; o host vem do produto resolvido, já que cada produto tem API própria
- **Prefixo de versão configurável** (`crates/kobana/src/spec.rs`) — `build_command_tree` recebe o prefixo a remover em vez de ter `/v1/`/`/v2/` hardcoded, que era uma amarra do banking dentro da biblioteca
- **`kobana schema`** passou a percorrer a mesma árvore de comandos usada no dispatch, em vez de reimplementar casamento de paths e inferência de método — elimina a duplicação que podia divergir do CLI real. A saída ganhou os campos `product` e `path_params`
- Specs renomeadas para `specs/banking-v1.json` e `specs/banking-v2.json`

## [0.4.1] - 2026-04-11

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **`kobana update` output** — defaults to a single human-readable line; when an update is available and stdin is a terminal, prompts `(Y/n)` before running the upgrade command inline (`brew upgrade`, `cargo install`, or the standalone self-update)
- **`--json` flag** added to `kobana update` to restore the machine-readable JSON output (never prompts, safe in pipes)

## [0.4.0] - 2026-04-11

### Added

- **`kobana update` command** — checks GitHub Releases for a newer version and prints status (current, latest, install method, install command). With `--check`, only prints; without, performs an atomic self-update for standalone Unix binaries or prints the correct upgrade command for Homebrew/Cargo installs
- **Daily auto-update check** — every normal command performs a best-effort (3s timeout) check at most once per day and prints a yellow stderr warning when a newer release exists. Respects TTY (no ANSI codes when piped/logged)

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **BREAKING: environment flags** — removed `--sandbox`, `--production`, `--development`. Use a single `--env <production|sandbox|development>` flag. The default is now **production** (was sandbox). `KOBANA_ENVIRONMENT` continues to work and accepts the same values
- **BREAKING: default environment** — now `production` instead of `sandbox`

## [0.3.0] - 2026-04-11

### Added

- **Interactive OAuth scope selector** — TUI drill-down for `auth login` when `--scopes` is not provided: first pick top-level groups, then sub-scopes per group, then read/write permission level
- **Human-readable scope descriptions** — pt-BR descriptions embedded for all 58 Kobana OAuth scopes and for top-level groups
- **Friendly OAuth denial page** — when the user declines on the consent screen, the browser shows a styled error page with the decoded reason instead of a connection-closed error; the CLI returns a descriptive auth error
- **UTF-8 URL decoding** on the OAuth callback query string

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **Credential key persistence** — enable `keyring` backend features (`apple-native`, `windows-native`, `sync-secret-service`); without features, keyring v3 silently "succeeded" and the encryption key was lost between runs, breaking every follow-up command after `auth login`
- **`resolve_token` error visibility** — propagate credential store errors instead of masking them behind a generic "No authentication configured" message

### Changed

- **`--output` validado (incompatível)** — o caminho de `--output` não pode mais ter `..`, caracteres de controle, nem apontar para um link simbólico, uma pasta ou um dispositivo: gravar através de um link sobrescrevia o arquivo para onde ele aponta. A checagem roda antes de qualquer requisição, inclusive no `--dry-run` e nos helpers. Caminhos absolutos e dentro do diretório atual continuam aceitos. Na hora de gravar, o arquivo é aberto sem seguir links (`O_NOFOLLOW`) e só é truncado depois de confirmado como arquivo comum, então um link posto no lugar depois da checagem também é recusado
- **`.env` do projeto mais restrito (incompatível)** — o CLI lia o `.env` do diretório atual e de todas as pastas acima dele. Agora lê só o do diretório atual (além do da pasta de configuração), e esse `.env` não pode mais definir `KOBANA_ACCOUNT_URL`, `KOBANA_CONFIG_DIR`, os tokens (`KOBANA_<PRODUTO>_TOKEN`, `KADU_TOKEN`), `KOBANA_CREDENTIALS_FILE`, `KOBANA_CLIENT_ID` nem `KOBANA_CLIENT_SECRET`: o CLI avisa no stderr e ignora. Um repositório de terceiros podia mandar o login para outro servidor, guardar as credenciais dentro dele ou fazer o CLI agir com o token de outra pessoa. Defina essas variáveis no ambiente ou no `.env` da pasta de configuração
- **`auth login` output** — richer JSON payload matching gws-cli style (credentials_file, encryption backend, scopes list)

## [0.2.2] - 2026-04-11

### Added

- **`--development` environment flag** — connects to `http://localhost:5005` (OAuth + API)
- **Full OAuth scopes list** — all 58 Kobana scopes requested by default
- **Verbose OAuth token exchange logging** — `--verbose` now shows request/response details for debugging
- **Custom `User-Agent`** on OAuth token requests (`kobana-cli/<version>`) to bypass CloudFront WAF

## [0.2.1] - 2026-04-10

### Added

- **Nix flake** — `nix run github:universokobana/kobana-cli` for installation and dev shell

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **OAuth token endpoint** — Use `app.kobana.com.br/oauth/token` instead of `api.kobana.com.br` (404)
- **OAuth redirect URI** — Use `127.0.0.1` instead of `localhost` to allow wildcard ports
- **OAuth default scope** — Request `read` only by default (was sending an invalid list of 57 resource scopes)

## [0.2.0] - 2026-04-09

### Added

- **PKCE authentication** — `kobana auth login` works zero-config with embedded public client_id `kobana-cli`
- **OAuth scopes** — All 57 Kobana scopes supported, customizable via `--scopes`
- **Agent skills** — SKILL.md files for all API modules (charge, payment, transfer, financial, admin, mailbox, data, security, v1)
- **Homebrew distribution** — `brew tap universokobana/tap && brew install kobana`
- **Project documentation** — README, AGENTS.md, CONTEXT.md, SECURITY.md, CHANGELOG, LICENSE, CLAUDE.md
- **Demo video** — VHS-generated GIF showcasing CLI features
- **CI/CD** — GitHub Actions with cross-platform builds (Linux/macOS/Windows) and automated releases

### Fixed

- **`--verbose` imprimia cookies de sessão** — os cabeçalhos das respostas (no login e nas chamadas à API) saíam inteiros no stderr, inclusive `Set-Cookie`, que vale como uma sessão aberta. `Set-Cookie`, `Cookie`, `Authorization` e `Proxy-Authorization` agora aparecem omitidos (de um cookie, só o nome)
- **OAuth authorize URL** — Separate URLs per environment (sandbox: `app-sandbox.kobana.com.br`, production: `app.kobana.com.br`)
- **Clippy warnings** — Resolved `derivable_impls`, `manual_split_once`, `too_many_arguments`
- **GitHub Actions** — Upgraded to v5 to fix Node.js 20 deprecation warnings

## [0.1.0] - 2026-04-08

### Added

- **Core CLI** — Dynamic command tree generated from embedded OpenAPI specs (v1 + v2)
- **Two-phase parsing** — Identifies service from argv, builds clap commands from spec, re-parses
- **HTTP client** — reqwest-based with Bearer auth, idempotency keys, structured error handling
- **Authentication** — Token via `KOBANA_TOKEN`, OAuth2 Authorization Code and Client Credentials flows
- **Credential store** — AES-256-GCM encrypted credentials with OS keyring (macOS Keychain, etc.) and file fallback
- **Auth commands** — `kobana auth login`, `logout`, `status`, `export`
- **Schema introspection** — `kobana schema --list` and `kobana schema <endpoint>` for runtime API discovery
- **Output formats** — JSON (default), table, CSV via `--output-format`
- **Field masks** — `--fields` to limit response fields and protect AI agent context windows
- **Dry-run** — `--dry-run` for all mutations, shows request without executing
- **Auto-pagination** — `--page-all` with NDJSON streaming, `--page-limit`, `--page-delay`
- **Input validation** — Path traversal, URL injection, control character, and double-encoding detection
- **Structured exit codes** — 0 (success), 1 (API), 2 (auth), 3 (validation), 4 (schema), 5 (internal)
- **Structured logging** — stderr via `KOBANA_LOG`, JSON file rotation via `KOBANA_LOG_FILE`
- **Environment support** — `--sandbox` / `--production` flags, `KOBANA_ENVIRONMENT` env var
- **Config** — `.env` file loading, `KOBANA_CONFIG_DIR` for custom config directory
- **Helpers** — `+emitir` (boleto), `+cobrar` (Pix), `+cancelar-lote` (batch cancel)
- **Shell completions** — bash, zsh, fish, powershell, elvish via `kobana completions <shell>`
- **API coverage** — Full v1 (boletos, clientes, webhooks) and v2 (charge, payment, transfer, financial, admin, mailbox, data, EDI, security)
