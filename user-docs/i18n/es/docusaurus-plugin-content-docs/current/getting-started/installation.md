---
id: installation
title: Instalación
sidebar_label: Instalación
sidebar_position: 1
description: Instala kobana en macOS, Linux o Windows — script, Homebrew, apt, dnf, zypper, WinGet, npm, Nix, binario listo o compilación desde el código.
---

# Instalación

`kobana` es un único binario, sin dependencias. Elige una forma de instalarlo y verifica con `kobana --version`.

## Script de instalación (macOS y Linux)

```bash
curl -fsSL https://raw.githubusercontent.com/universokobana/kobana-cli/main/scripts/install.sh | bash
```

El script descarga el binario de la release más reciente en `~/.kobana/bin`, verifica el SHA-256 que publica GitHub y crea el enlace `~/.local/bin/kobana`. Confirma que `~/.local/bin` esté en tu `PATH`.

| Para | Haz |
|---|---|
| Instalar una versión específica | `curl -fsSL … \| bash -s -- v0.12.0` |
| Cambiar las carpetas | `KOBANA_INSTALL_DIR` (binario) y `KOBANA_BIN_DIR` (enlace) |
| Forzar el idioma de los mensajes | `KOBANA_LANG=pt`, `en` o `es` |

## Homebrew (macOS y Linux)

```bash
brew tap universokobana/tap
brew install kobana
```

Para actualizar: `brew update && brew upgrade kobana`.

## Linux: apt, dnf y zypper

Repositorios firmados con GPG, publicados en `https://universokobana.github.io/kobana-cli`. La página de esa URL muestra el fingerprint de la clave, para que lo verifiques.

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

Para actualizar, usa el gestor de paquetes de tu distribución: `sudo apt upgrade kobana` o `sudo dnf upgrade kobana`. Los archivos `.deb` y `.rpm` también están en cada [release](https://github.com/universokobana/kobana-cli/releases/latest).

## WinGet (Windows)

```powershell
winget install Kobana.CLI
```

Para actualizar: `winget upgrade Kobana.CLI`.

:::note
La publicación en el catálogo de WinGet está en revisión por Microsoft. Hasta que salga, usa el binario `kobana-cli-windows-amd64.exe`, en la sección de abajo.
:::

## npm (macOS, Linux y Windows)

```bash
npm install -g @kobana/cli
```

El paquete no trae el código: descarga de la release de GitHub el binario de tu plataforma y verifica el SHA-256, que va guardado dentro del propio paquete. Si el gestor bloquea los scripts de instalación (`--ignore-scripts`, el valor por defecto de npm 12 y de pnpm), la descarga ocurre la primera vez que ejecutas `kobana`. Requiere Node 18 o más nuevo.

Para actualizar: `kobana update`, que ejecuta `npm install -g @kobana/cli@latest`.

## Binarios listos

Descarga el archivo de tu plataforma en la [página de Releases](https://github.com/universokobana/kobana-cli/releases/latest) y colócalo en el `PATH`.

| Plataforma | Archivo |
|---|---|
| Linux x86_64 | [`kobana-cli-linux-amd64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-linux-amd64) |
| Linux ARM64 | [`kobana-cli-linux-arm64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-linux-arm64) |
| macOS Intel | [`kobana-cli-darwin-amd64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-darwin-amd64) |
| macOS Apple Silicon | [`kobana-cli-darwin-arm64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-darwin-arm64) |
| Windows x86_64 | [`kobana-cli-windows-amd64.exe`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-windows-amd64.exe) |

Los nombres son enlaces de descarga directa de la última versión. En macOS y Linux, haz el archivo ejecutable y muévelo al `PATH`:

```bash
chmod +x kobana-cli-darwin-arm64
sudo mv kobana-cli-darwin-arm64 /usr/local/bin/kobana
```

## Verificar el origen

Los binarios de macOS están firmados y notarizados por Apple, y el de Windows tiene firma Authenticode. Cada binario también tiene una atestación de procedencia (GitHub Artifact Attestations, firmada con Sigstore). Para comprobar que lo generó este repositorio, con el [GitHub CLI](https://cli.github.com/) instalado:

```bash
gh attestation verify kobana-cli-linux-amd64 --repo universokobana/kobana-cli
```

El SHA-256 que verifican el script y `kobana update` viene del mismo lugar que el binario, así que solo detecta corrupción en la descarga; la atestación es la verificación independiente.

## Nix

```bash
# Ejecutar directo desde GitHub
nix run github:universokobana/kobana-cli

# Instalar en el perfil
nix profile install github:universokobana/kobana-cli
```

## Desde el código

```bash
git clone https://github.com/universokobana/kobana-cli.git
cd kobana-cli
cargo install --path crates/kobana-cli
```

Requiere [Rust](https://rustup.rs/) 1.86 o más reciente.

## Actualización

```bash
kobana update            # instala la versión más reciente
kobana update --check    # solo dice si hay una versión nueva
kobana update --check --json
```

En la instalación por script, `kobana update` descarga el binario de la release, verifica el SHA-256 y reemplaza el ejecutable. En Homebrew, WinGet, npm y Cargo ejecuta (tras preguntar) el comando de cada uno; en los paquetes `.deb` y `.rpm` y los demás casos solo muestra el comando de actualización. Con `--json`, la salida incluye `current`, `latest`, `update_available`, `release_url`, `install_method` e `install_command`.

Los demás comandos avisan por stderr cuando hay una versión nueva, consultando GitHub como máximo una vez al día y con un timeout corto. `kobana update` y `kobana completions` no avisan.

## Autocompletado del shell

```bash
kobana completions bash > /etc/bash_completion.d/kobana
kobana completions zsh > ~/.zfunc/_kobana
kobana completions fish > ~/.config/fish/completions/kobana.fish
kobana completions powershell > kobana.ps1
```

Consulta [`kobana completions`](/manual/commands/completions).

## Siguiente paso

[Autenticación](/getting-started/authentication): cada producto tiene su propia credencial.
