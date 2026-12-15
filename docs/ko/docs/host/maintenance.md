---
title: "서비스 상태 및 업데이트 | Host 서비스"
description: "Nimote Connect 서비스를 확인하고 포함된 Host 서비스를 업데이트하는 방법입니다."
---

# 서비스 상태 및 업데이트

Nimote Connect를 설치한 컴퓨터에서 같은 사용자 계정으로 명령을 실행하세요. CLI 경로는 macOS와 Linux에서 `~/.local/bin/nimoteconn`, Windows에서 `%LOCALAPPDATA%\NimoteConnect\nimoteconn.exe`입니다.

```sh
~/.local/bin/nimoteconn status
~/.local/bin/nimoteconn host status
```

Windows PowerShell에서는 다음과 같이 실행합니다.

```powershell
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" status
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" host status
```

첫 번째 명령은 Connect 서비스를, 두 번째 명령은 함께 설치된 Host 서비스를 확인합니다. CLI가 `PATH`에 있으면 전체 경로 대신 `nimoteconn`을 사용하면 됩니다.

## Nimote Connect 업데이트

업데이트 전에 실행 중인 Host 작업을 마치세요. 지원되는 macOS 및 Linux 컴퓨터에서는 NimoteCode의 Nimote Connect 업데이트 기능을 사용합니다. 수동 설치나 제거는 [Nimote Connect 안내](/ko/docs/connect)를 따르고 기존 설치 계정을 사용하세요.

[Nimote Connect Releases](https://github.com/mobiledevloperlab/nimote-connect/releases) · [Host 서비스 개요](/ko/docs/host)
