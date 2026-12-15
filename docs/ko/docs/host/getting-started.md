---
title: "Host 세션을 위한 Nimote Connect 설치 | NimoteCode"
description: "Nimote Connect를 설치하고 SSH를 통해 포함된 Host 서비스로 원격 세션을 관리합니다."
---

# Host 세션을 위한 Nimote Connect 설치

Nimote Connect 패키지에는 `nimoteconn` CLI와 Connect 및 Host 서비스가 포함됩니다. Connect는 기기 연결과 선택적 공개 전송을 담당하고, Host 서비스는 인증된 SSH 연결을 통해 관리 세션을 제공합니다. Android와 iOS에서 관리형 공개 경로와 앱 내 Host 세션을 사용하려면 Pro가 필요합니다.

## NimoteCode에서 설치 {#install-over-ssh}

NimoteCode에서 **Machines**를 열고 컴퓨터의 SSH 연결을 선택한 뒤 **Host**를 엽니다. **Install Nimote Connect**를 선택하세요. 지원되는 64비트 macOS 및 Linux에서는 설치 마법사가 알맞은 패키지를 내려받아 검증하고 SSH로 설치하며 이후 업데이트도 할 수 있습니다. 프로젝트에 접근할 수 있는 SSH 계정을 사용하고 관리 작업 중에는 컴퓨터와 SSH 서비스를 계속 실행하세요.

## 직접 설치 {#host-install}

[Nimote Connect 릴리스](https://github.com/mobiledevloperlab/nimote-connect/releases)에서 OS에 맞는 파일과 SHA-256 체크섬을 내려받아 압축 해제 전에 검증하세요. SSH와 같은 시스템 계정으로 macOS/Linux에서는 `./install.sh`, Windows PowerShell에서는 `.\install.ps1`을 실행합니다. 현재 공개된 Windows 패키지는 CLI만 제공하며 데스크톱 GUI 포함 여부는 릴리스별로 다릅니다.

`nimoteconn host status`로 Host 상태를 확인하고 `nimoteconn doctor`로 진단 정보를 만드세요. 제공되는 Host 명령은 설치 패키지, 구성된 도구, 계정 권한에 따라 달라집니다.

[Host 세션](/ko/docs/host) · [패키지 호환성](/ko/docs/host/compatibility) · [Nimote Connect 설정](/ko/docs/connect)
