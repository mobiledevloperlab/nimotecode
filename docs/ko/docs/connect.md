---
title: "Nimote Connect 다운로드 및 설치"
description: "Nimote Connect 패키지 선택, GUI와 CLI 설치, 원격 접속 활성화 및 업데이트 방법."
---

# Nimote Connect 설치

Nimote Connect는 컴퓨터의 SSH 서버로 이어지는 관리형 네트워크 경로를 제공합니다. NimoteCode의 **Connect / Tailscale** 목록에서 이 관리형 경로로 페어링된 컴퓨터를 선택할 때 설치합니다. 이미 접속 가능한 SSH 주소(개인 Tailscale IP 또는 MagicDNS 이름 포함)가 있다면 Connect 없이 직접 SSH를 사용할 수 있습니다. Host 서비스는 독립적으로 실행되며 인증된 SSH 연결을 통해 고급 기능을 제공합니다.

Android와 iOS에서 관리형 Connect 경로로 페어링된 컴퓨터를 선택하려면 Pro가 필요합니다. 데스크톱 패키지 설치는 무료입니다. 직접 SSH와 개인 Tailscale에는 Connect나 Pro가 필요하지 않습니다.

| 필요한 작업 | 방법 | Pro |
| --- | --- | --- |
| 이미 접근 가능한 컴퓨터에 휴대폰에서 SSH | 직접 SSH | 무료 |
| 내 tailnet으로 네트워크를 넘어 컴퓨터에 연결 | 개인 Tailscale | 무료 |
| 공인 IP, 포트 포워딩 또는 별도 VPN 없이 페어링된 컴퓨터에 연결 | Nimote Connect 관리 경로 | Android 및 iOS에서 Pro |
| 연결을 끊은 뒤에도 터미널, 작업 및 Agent 세션 계속 실행 | Host 서비스 | Pro |


NimoteCode의 연결된 기기 목록에서 공용 네트워크로 접속하려면 컴퓨터에 Nimote Connect를 설치하고 계정에 연결한 뒤 원격 접속을 활성화해야 합니다. 이미 접속 가능한 SSH 주소나 개인 Tailscale 주소를 통한 직접 SSH에는 필요하지 않습니다.

Connect는 컴퓨터의 SSH 서버까지 연결 경로를 제공합니다. 연결 후 원격 작업 공간, 파일 및 SSH 터미널을 사용할 수 있습니다. Host 서비스 세션은 지속 작업과 Agent 세션을 위한 별도의 선택 기능이며 공용 SSH나 터미널의 필수 조건이 아닙니다. 현재 상용 패키지에는 Host도 함께 들어 있습니다.

| 기능 | Connect | Host |
| --- | --- | --- |
| 역할 | 연결된 Nimote 경로로 컴퓨터의 SSH 서버에 도달 | 컴퓨터에서 터미널, 작업과 호환 Agent를 계속 실행 |
| 직접 SSH / 개인 Tailscale에 필요 | 불필요 | 불필요 |
| Connect의 연결된 컴퓨터 선택에 필요 | 필요 | 불필요 |
| 관리형 Host 세션에 필요 | 패키지에 포함되지만 기존 SSH 경로가 있으면 Connect 경로는 선택 사항 | 필요 |

패키지를 설치해도 Connect 관리형 경로 사용이 강제되지 않습니다. 기존 SSH 경로를 통해 함께 설치된 Host를 사용할 수 있습니다. 개념은 [Host 세션](/ko/docs/host), 앱 설치 과정은 [Host용 Connect 설치](/ko/docs/host/getting-started)를 확인하세요.

<ConnectDownload />

Nimote Connect는 OpenSSH를 통해 컴퓨터에 연결합니다. 시작하기 전에 컴퓨터에 로그인되어 있고 OpenSSH Server가 실행 중이며, 같은 계정으로 NimoteCode에서 로그인할 수 있는지 확인하세요.

[Nimote Connect 릴리스 페이지](https://github.com/mobiledevloperlab/nimote-connect/releases)에서 macOS, Linux, Windows의 arm64와 amd64용 안정판 CLI를 제공합니다. Connect와 Host가 포함됩니다. 같은 릴리스의 패키지와 `.sha256` 파일을 사용하세요. Apple silicon은 `darwin-arm64`, Intel Mac은 `darwin-amd64`, Linux x86_64은 `linux-amd64`, Linux aarch64는 `linux-arm64`, Windows x64는 `windows-amd64`, Windows ARM은 `windows-arm64`를 선택합니다. 현재 공개 릴리스는 CLI 패키지입니다.

지원되는 macOS와 Linux에서는 NimoteCode에서 먼저 SSH로 접속한 뒤 **개발 머신 → Host → Nimote Connect 설치**를 선택하세요. 마법사가 nimotecode.com에서 릴리스 목록을 읽고 GitHub에서 패키지를 내려받아 검증합니다. Windows이거나 마법사를 사용할 수 없다면 수동으로 설치하세요.

macOS에서는 `shasum -a 256 -c nimote-connect-*-darwin-*.tar.gz.sha256`, Linux에서는 `sha256sum -c nimote-connect-*-linux-*.tar.gz.sha256`로 `OK`를 확인한 뒤 압축을 풉니다. Windows에서는 PowerShell의 `Get-FileHash .\nimote-connect-*-windows-*.zip -Algorithm SHA256` 결과를 `.sha256` 파일의 첫 번째 값과 비교하세요.

macOS / Linux에서는 압축을 풀고 일반 데스크톱 사용자로 `./install.sh`를 실행합니다. Windows PowerShell에서는 `.\install.ps1`을 실행합니다. 컴퓨터에서 OpenSSH를 켜고 기기 연결을 승인한 다음 `~/.local/bin/nimoteconn remote-access enable`을 실행하세요. NimoteConn 데스크톱 GUI가 명시된 패키지에서만 macOS의 `~/Applications/NimoteConn.app` 또는 Linux의 `~/.local/bin/nimoteconn gui --connect`를 사용할 수 있습니다.

CLI 명령: `nimoteconn status`(Connect 상태), `nimoteconn host status`(Host 상태), `nimoteconn remote-access status`(원격 접속 상태), `nimoteconn remote-access disable`(비활성화), `nimoteconn doctor`(진단), `nimoteconn restart`(재시작), `nimoteconn logout`(연결 해제). Windows PowerShell에서는 `nimoteconn` 대신 `& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe"`를 사용합니다. `remote-access status`가 준비 완료 또는 등록됨을 표시하면 NimoteCode의 **Connect / Tailscale**에서 컴퓨터를 선택합니다.

업데이트할 때는 새 패키지의 체크섬을 확인하고 기존 설치 사용자로 설치 프로그램을 다시 실행합니다. 먼저 실행 중인 Host 작업을 마치세요. 기존 연결을 유지하려면 macOS / Linux는 `./install.sh --skip-login`, Windows는 `.\install.ps1 -SkipLogin`을 사용할 수 있습니다. [전체 영어 설치 안내](/docs/connect)를 참고하세요.
