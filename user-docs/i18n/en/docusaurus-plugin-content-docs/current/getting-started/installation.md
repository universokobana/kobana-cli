---
id: installation
title: Installation
sidebar_label: Installation
sidebar_position: 1
description: Install kobana on macOS, Linux or Windows — script, Homebrew, apt, dnf, zypper, WinGet, npm, Nix, prebuilt binary or build from source.
---

# Installation

`kobana` is a single binary with no dependencies. Pick an install method and check it with `kobana --version`.

## Install script (macOS and Linux)

```bash
curl -fsSL https://raw.githubusercontent.com/universokobana/kobana-cli/main/scripts/install.sh | bash
```

The script downloads the binary from the latest release to `~/.kobana/bin`, checks the SHA-256 that GitHub publishes, and creates the `~/.local/bin/kobana` link. Make sure `~/.local/bin` is in your `PATH`.

| To | Do |
|---|---|
| Install a specific version | `curl -fsSL … \| bash -s -- v0.12.0` |
| Change the folders | `KOBANA_INSTALL_DIR` (binary) and `KOBANA_BIN_DIR` (link) |
| Force the message language | `KOBANA_LANG=pt`, `en` or `es` |

## Homebrew (macOS and Linux)

```bash
brew tap universokobana/tap
brew install kobana
```

To update: `brew update && brew upgrade kobana`.

## Linux: apt, dnf and zypper

GPG-signed repositories, published at `https://universokobana.github.io/kobana-cli`. The page at that URL shows the key fingerprint, so you can check it.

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

To update, use your distribution's package manager: `sudo apt upgrade kobana` or `sudo dnf upgrade kobana`. The `.deb` and `.rpm` files are also on every [release](https://github.com/universokobana/kobana-cli/releases/latest).

## WinGet (Windows)

```powershell
winget install Kobana.CLI
```

To update: `winget upgrade Kobana.CLI`.

:::note
The WinGet catalog listing is under review by Microsoft. Until it is out, use the `kobana-cli-windows-amd64.exe` binary, in the section below.
:::

## npm (macOS, Linux and Windows)

```bash
npm install -g @kobana/cli
```

The package does not ship the code: it downloads the binary for your platform from the GitHub release and checks the SHA-256, which is stored inside the package itself. If your package manager blocks install scripts (`--ignore-scripts`, the default in npm 12 and pnpm), the download happens the first time you run `kobana`. Requires Node 18 or newer.

To update: `kobana update`, which runs `npm install -g @kobana/cli@latest`.

## Prebuilt binaries

Download the file for your platform from the [Releases page](https://github.com/universokobana/kobana-cli/releases/latest) and put it in your `PATH`.

| Platform | File |
|---|---|
| Linux x86_64 | [`kobana-cli-linux-amd64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-linux-amd64) |
| Linux ARM64 | [`kobana-cli-linux-arm64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-linux-arm64) |
| macOS Intel | [`kobana-cli-darwin-amd64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-darwin-amd64) |
| macOS Apple Silicon | [`kobana-cli-darwin-arm64`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-darwin-arm64) |
| Windows x86_64 | [`kobana-cli-windows-amd64.exe`](https://github.com/universokobana/kobana-cli/releases/latest/download/kobana-cli-windows-amd64.exe) |

The names are direct download links for the latest version. On macOS and Linux, make the file executable and move it onto your `PATH`:

```bash
chmod +x kobana-cli-darwin-arm64
sudo mv kobana-cli-darwin-arm64 /usr/local/bin/kobana
```

## Verify the origin

The macOS binaries are signed and notarized by Apple, and the Windows one has an Authenticode signature. Each binary also has a provenance attestation (GitHub Artifact Attestations, signed through Sigstore). To check that it was built by this repository, with the [GitHub CLI](https://cli.github.com/) installed:

```bash
gh attestation verify kobana-cli-linux-amd64 --repo universokobana/kobana-cli
```

The SHA-256 that the script and `kobana update` check comes from the same place as the binary, so it only catches corruption in the download; the attestation is the independent check.

## Nix

```bash
# Run straight from GitHub
nix run github:universokobana/kobana-cli

# Install into your profile
nix profile install github:universokobana/kobana-cli
```

## From source

```bash
git clone https://github.com/universokobana/kobana-cli.git
cd kobana-cli
cargo install --path crates/kobana-cli
```

Requires [Rust](https://rustup.rs/) 1.86 or newer.

## Updating

```bash
kobana update            # installs the latest version
kobana update --check    # only says whether there is a new version
kobana update --check --json
```

If you installed with the script, `kobana update` downloads the release binary, checks the SHA-256 and replaces the executable. With Homebrew, WinGet, npm and Cargo it runs each one's command (after asking); for the `.deb` and `.rpm` packages and the other methods it only prints the update command. With `--json`, the output includes `current`, `latest`, `update_available`, `release_url`, `install_method` and `install_command`.

The other commands warn on stderr when there is a new version, checking GitHub at most once a day and with a short timeout. `kobana update` and `kobana completions` do not warn.

## Shell completion

```bash
kobana completions bash > /etc/bash_completion.d/kobana
kobana completions zsh > ~/.zfunc/_kobana
kobana completions fish > ~/.config/fish/completions/kobana.fish
kobana completions powershell > kobana.ps1
```

See [`kobana completions`](/manual/commands/completions).

## Next step

[Authentication](/getting-started/authentication): each product has its own credential.
