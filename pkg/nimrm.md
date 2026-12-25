# nimrm

> Native WinRM shell client with NTLM, Kerberos, file transfers, in-memory operations, and multi-session support

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/nimrm.html)

[Repository](https://github.com/blue0x1/Nimrm) · [Manifest](https://github.com/blue0x1/Nimrm/blob/HEAD/nimrm.nimble) · [Website](https://github.com/blue0x1/nimrm)

## Installation

Nimble: `nimble install nimrm` · Atlas: `atlas use nimrm`

## Metadata

- License: MIT
- Owner: blue0x1
- Author: Chokri Hammedi (blue0x1)
- Stable release: v1.2.0
- Latest tag: v1.2.0
- Development manifest: 1.2.0
- Requires Nim: >= 1.6.0
- Last commit date: 2026-09-11
- Stars: 6
- Documentation: unavailable

Tags: [winrm](https://nimble.eu.org/categories/winrm.md), [shell](https://nimble.eu.org/categories/shell.md), [ntlm](https://nimble.eu.org/categories/ntlm.md), [kerberos](https://nimble.eu.org/categories/kerberos.md), [powershell](https://nimble.eu.org/categories/powershell.md), [windows](https://nimble.eu.org/categories/windows.md), [remote](https://nimble.eu.org/categories/remote.md), [security](https://nimble.eu.org/categories/security.md), [pentesting](https://nimble.eu.org/categories/pentesting.md), [cli](https://nimble.eu.org/categories/cli.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.6.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/nimrm/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimrm.json) · [versions](https://nimble.eu.org/api/v1/packages/nimrm/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimrm/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimrm/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimrm/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimrm/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimrm,winrm,nimux,inim)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimrm](https://nimble.eu.org/pkg/nimrm.md) | Selected | v1.2.0 | >= 1.6.0 | MIT | 2026-09-11 | 0
[winrm](https://nimble.eu.org/pkg/winrm.md) | #winrm | — | >= 1.6.0 | MIT | 2026-06-10 | 0
[nimux](https://nimble.eu.org/pkg/nimux.md) | #winrm | v1.0.9 | >= 1.6.10 | AGPL-3.0-only | 2026-11-30 | 0
[inim](https://nimble.eu.org/pkg/inim.md) | #shell | v1.0.0 | — | MIT | 2026-02-08 | 1

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/blue0x1/Nimrm/blob/HEAD/README.md)

```text
nimrm

  
  

  Native WinRM shell client written in Nim

  
    Version 1.2.0 ·
    Author Chokri Hammedi (blue0x1) ·
    License MIT
  

  
  
  
  
  
  

  
  

Legal Notice

nimrm is intended for lawful administration, security testing, and research on systems you own or have explicit permission to access. The author is not responsible for misuse or damage caused by this tool.

Table of Contents

- Overview

- Features

- Requirements

- Installation

- Build

- Performance

- Usage

- Options

- Interactive Commands

- Session Management

- Examples

- Notes

- License

Overview

nimrm provides a compact and fast WinRM shell with practical authentication, command execution, transfer, and reporting helpers. It is built as a native Nim binary with no Nim package dependencies.

Features

Area | Support

Authentication | NTLM password, NTLM hash, Kerberos via KRB5CCNAME

WinRM transport | HTTP, HTTPS/TLS, custom port

Shell | Interactive PowerShell, CMD prefix, one-shot command mode, command and local path autocomplete

Transfers | File upload/download, recursive directory transfer, remote session-to-session file and directory relay

In-memory | PowerShell script import, managed .NET assembly execution

Reporting | AD/domain context, logging and auditing posture

Reliability | Kerberos message wrapping, transport reset/retry handling

Requirements

Component | Requirement

Build | Nim >= 1.6.0

Kerberos | libgssapi_krb5.so.2 on Linux or libgssapi_krb5.dylib on macOS

TLS build | OpenSSL and -d:ssl

Target | WinRM reachable on the selected port

Installation

Nimble:

nimble install nimrm

Download the latest release:

curl -L -o nimrm https://github.com/blue0x1/nimrm/releases/latest/download/nimrm
chmod +x nimrm

Windows release binary:

Invoke-WebRequest -Uri https://github.com/blue0x1/nimrm/releases/latest/download/nimrm.exe -OutFile nimrm.exe

Debian package:

curl -L -o nimrm_1.2.0_amd64.deb https://github.com/blue0x1/nimrm/releases/latest/download/nimrm_1.2.0_amd64.deb
sudo dpkg -i nimrm_1.2.0_amd64.deb

BlackArch:

sudo pacman -S nimrm

The BlackArch PKGBUILD tracks the latest upstream git commit, so new releases reach BlackArch users on their next system update. If nimrm is already installed, upgrade it with:

sudo pacman -Syu nimrm

Build from source:

git clone https://github.com/blue0x1/nimrm.git
cd nimrm
make linux

Build

make linux

make ssl

make windows

The Windows target builds one self-contained SSL-capable executable at dist/windows/nimrm.exe. The launcher is written in Nim and embeds the generated WinRM core plus the required runtime DLLs from vendor/windows-runtime/, extracts them to a temporary runtime directory when executed, then runs the core with the same arguments. This supports plain HTTP WinRM unless --tls / --ssl is passed, and HTTPS WinRM when TLS is enabled. The embedded OpenSSL runtime uses:

libssl-3-x64.dll
libcrypto-3-x64.dll

Kerberos mode (-k / --kerb) is loaded lazily on Windows so the executable can start even when Kerberos is not used. The Windows build embeds the MIT Kerberos/GSSAPI runtime used by Kerberos mode.

Manual build:

nim c -d:release --opt:speed -o:nimrm nimrm.nim

Performance

nimrm is designed to stay fast by using a native Nim binary, persistent WinRM runspace, chunked transfer logic, and compact progress rendering.

Operation | Implementation

Upload | Chunked Base64 writes with adaptive retry on large envelopes

Download | Streamed Base64 chunks with progress tracking and a fast path for small files

Remote session relay | Reads from one WinRM session and writes to another through controller memory without writing the file to local disk

Directory transfer | Recursive file enumeration using the same chunked transfer path

Command execution | Reuses the active WinRM shell/runspace instead of reconnecting per command

Usage

NTLM password:

./nimrm -T 192.168.1.10 -A 'CORP\administrator' -P 'Password123'

NTLM pass-the-hash:

./nimrm -T 192.168.1.10 -A 'CORP\user' -N aad3b435b51404eeaad3b435b51404ee:0123456789abcdef0123456789abcdef

Kerberos:

KRB5CCNAME=FILE:/tmp/user.ccache ./nimrm -k -T dc01.corp.local -Z CORP.LOCAL

Force NTLM message encryption over HTTP:

./nimrm -T 192.168.1.10 -A 'CORP\user' -P 'Password123' --seal

Custom port:

./nimrm -T 192.168.1.10 -A 'CORP\user' -P 'Password123' -p 5985

One-shot command:

./nimrm -T 192.168.1.10 -A 'CORP\user' -P 'Password123' -c 'whoami'

Skip TLS certificate verification (self-signed certs):

./nimrm -T 192.168.1.10 -A 'CORP\user' -P 'Password123' --tls --insecure

Options

Option | Description

-T, --target | Target IP or hostname

-A, --account | Username: user, user@domain, or DOMAIN\user

-P, --secret | NTLM password

-p, --port | WinRM port

-N, --nt-proof | NT hash or LM:NT hash

-Z, --krb-zone | Kerberos realm override

-K, --kerb-spn | Kerberos SPN override

-k, --kerb | Use Kerberos authentication

-c, --command | Execute one command and exit

--tls | Use HTTPS/TLS

--insecure | Skip TLS certificate verification

-h, --help | Show help

Interactive Commands

Command | Description

/help | Show help

exit, quit | Close shell

!<cmd> | Run through cmd.exe

upload <local> [remote] | Upload one file

download <remote> [local] | Download one file

rupload <remote> <session> [dest] | Copy a remote file from the active session to another session through memory

rdownload <session> <remote> [dest] | Copy a remote file from another session to the active session through memory

rupload-dir <remote> <session> [dest] | Copy a remote directory from the active session to another session through memory

rdownload-dir <session> <remote> [dest] | Copy a remote directory from another session to the active session through memory

upload-dir <local> [remote] | Upload a directory

download-dir <remote> [local] | Download a directory

invoke-script <ps1> [args] | Import local PowerShell from memory

execute-assembly <exe> [args] | Run managed .NET from memory

ad-info | Show AD/domain context
```

Excerpt only. [Full context](https://nimble.eu.org/pkg/nimrm/context.md)
