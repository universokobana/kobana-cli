---
id: installation
title: Instalação
sidebar_label: Instalação
sidebar_position: 1
description: Instale o kobana no macOS, Linux ou Windows — script, Homebrew, apt, dnf, zypper, WinGet, npm, Nix, binário pronto ou build a partir do código.
---

# Instalação

O `kobana` é um único binário, sem dependências. Escolha um jeito de instalar e confira com `kobana --version`.

## Script de instalação (macOS e Linux)

```bash
curl -fsSL https://raw.githubusercontent.com/universokobana/kobana-cli/main/scripts/install.sh | bash
```

O script baixa o binário da release mais recente para `~/.kobana/bin`, confere o SHA-256 que o GitHub publica e cria o link `~/.local/bin/kobana`. Confirme que `~/.local/bin` está no seu `PATH`.

| Para | Faça |
|---|---|
| Instalar uma versão específica | `curl -fsSL … \| bash -s -- v0.12.0` |
| Trocar as pastas | `KOBANA_INSTALL_DIR` (binário) e `KOBANA_BIN_DIR` (link) |
| Forçar o idioma das mensagens | `KOBANA_LANG=pt`, `en` ou `es` |

## Homebrew (macOS e Linux)

```bash
brew tap universokobana/tap
brew install kobana
```

Para atualizar: `brew update && brew upgrade kobana`.

## Linux: apt, dnf e zypper

Repositórios assinados com GPG, publicados em `https://universokobana.github.io/kobana-cli`. A página dessa URL mostra o fingerprint da chave, para você conferir.

```bash
# Debian / Ubuntu
sudo install -d -m 0755 /etc/apt/keyrings
curl -fsSL https://universokobana.github.io/kobana-cli/kobana.gpg | sudo tee /etc/apt/keyrings/kobana.gpg >/dev/null
echo "deb [signed-by=/etc/apt/keyrings/kobana.gpg] https://universokobana.github.io/kobana-cli/apt stable main" \
  | sudo tee /etc/apt/sources.list.d/kobana.list
sudo apt update && sudo apt install kobana

# Fedora / RHEL / CentOS
sudo rpm --import https://universokobana.github.io/kobana-cli/kobana.asc
sudo curl -fsSL -o /etc/yum.repos.d/kobana.repo https://universokobana.github.io/kobana-cli/rpm/kobana.repo
sudo dnf install kobana

# openSUSE / SUSE
sudo rpm --import https://universokobana.github.io/kobana-cli/kobana.asc
sudo zypper addrepo https://universokobana.github.io/kobana-cli/rpm/kobana.repo
sudo zypper install kobana
```

Para atualizar, use o gerenciador da distribuição: `sudo apt upgrade kobana` ou `sudo dnf upgrade kobana`. Os arquivos `.deb` e `.rpm` também estão em cada [release](https://github.com/universokobana/kobana-cli/releases/latest).

## WinGet (Windows)

```powershell
winget install Kobana.CLI
```

Para atualizar: `winget upgrade Kobana.CLI`.

:::note
A publicação no catálogo do WinGet está em análise pela Microsoft. Até ela sair, use o binário `kobana-cli-windows-amd64.exe`, na seção abaixo.
:::

## npm (macOS, Linux e Windows)

```bash
npm install -g @kobana/cli
```

O pacote não traz o código: baixa da release do GitHub o binário da sua plataforma e confere o SHA-256, que vai gravado dentro do próprio pacote. Se o gerenciador bloquear scripts de instalação (`--ignore-scripts`, o padrão do npm 12 e do pnpm), o download acontece na primeira execução de `kobana`. Requer Node 18 ou mais novo.

Para atualizar: `kobana update`, que roda `npm install -g @kobana/cli@latest`.

## Binários prontos

Baixe o arquivo da sua plataforma na [página de Releases](https://github.com/universokobana/kobana-cli/releases/latest) e coloque-o no `PATH`.

| Plataforma | Arquivo |
|---|---|
| Linux x86_64 | [`kobana-cli-linux-amd64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-linux-amd64) |
| Linux ARM64 | [`kobana-cli-linux-arm64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-linux-arm64) |
| macOS Intel | [`kobana-cli-darwin-amd64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-darwin-amd64) |
| macOS Apple Silicon | [`kobana-cli-darwin-arm64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-darwin-arm64) |
| Windows x86_64 | [`kobana-cli-windows-amd64.exe`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-windows-amd64.exe) |

Os nomes são links de download direto da versão mais recente. No macOS e no Linux, torne o arquivo executável e mova-o para o `PATH`:

```bash
chmod +x kobana-cli-darwin-arm64
sudo mv kobana-cli-darwin-arm64 /usr/local/bin/kobana
```

## Conferir a origem

Os binários do macOS são assinados e notarizados pela Apple, e o do Windows tem assinatura Authenticode. Cada binário também tem um atestado de proveniência (GitHub Artifact Attestations, assinado via Sigstore). Para conferir que ele foi gerado por este repositório, com o [GitHub CLI](https://cli.github.com/) instalado:

```bash
gh attestation verify kobana-cli-linux-amd64 --repo universokobana/kobana-cli
```

O SHA-256 que o script e o `kobana update` conferem vem do mesmo lugar do binário, então só detecta corrupção no download; o atestado é a verificação independente.

## Nix

```bash
# Rodar direto do GitHub
nix run github:universokobana/kobana-cli

# Instalar no perfil
nix profile install github:universokobana/kobana-cli
```

## A partir do código

```bash
git clone https://github.com/universokobana/kobana-cli.git
cd kobana-cli
cargo install --path crates/kobana-cli
```

Exige [Rust](https://rustup.rs/) 1.86 ou mais novo.

## Atualização

```bash
kobana update            # instala a versão mais recente
kobana update --check    # só diz se há versão nova
kobana update --check --json
```

Na instalação pelo script, `kobana update` baixa o binário da release, confere o SHA-256 e troca o executável. No Homebrew, no WinGet, no npm e no Cargo ele roda (depois de perguntar) o comando de cada um; nos pacotes `.deb` e `.rpm` e nos outros casos só mostra o comando de atualização. Com `--json`, a saída traz `current`, `latest`, `update_available`, `release_url`, `install_method` e `install_command`.

Os outros comandos avisam no stderr quando há versão nova, consultando o GitHub no máximo uma vez por dia e com timeout curto. `kobana update` e `kobana completions` não avisam.

## Autocompletar do shell

```bash
kobana completions bash > /etc/bash_completion.d/kobana
kobana completions zsh > ~/.zfunc/_kobana
kobana completions fish > ~/.config/fish/completions/kobana.fish
kobana completions powershell > kobana.ps1
```

Veja [`kobana completions`](/manual/commands/completions).

## Próximo passo

[Autenticação](/getting-started/authentication): cada produto tem a sua credencial.
