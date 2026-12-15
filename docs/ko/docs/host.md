---
title: "Nimote Connect Host 세션 | NimoteCode"
description: "Nimote Connect와 함께 설치되는 Host 서비스를 SSH로 사용해 지원되는 터미널, 작업, 에이전트 세션을 이어갑니다."
---

# Nimote Connect Host 세션

지원되는 macOS 및 Linux 패키지는 사용자 단위 서비스 두 개를 설치합니다. Connect는 기기 연결과 선택적 공개 전송을 담당하고, Host는 세션 및 GitHub Issue 워크플로를 담당합니다. 현재 공개된 Windows 패키지는 `nimoteconn` CLI입니다. 데스크톱 GUI는 릴리스에 명시된 경우에만 포함됩니다.

## Connect와 Host의 역할

NimoteCode는 SSH로 컴퓨터를 인증하고 원격 작업 공간에 연결합니다. Nimote Connect는 페어링된 컴퓨터의 SSH 서버에 연결하는 선택적 네트워크 경로를 제공합니다. 함께 설치되는 Host 서비스는 인증된 SSH 연결을 통해 사용하며 휴대전화 연결이 끊긴 뒤에도 지원되는 터미널, 작업, 에이전트 세션을 계속 실행할 수 있습니다.

| 필요한 작업 | 사용할 기능 |
| --- | --- |
| SSH 서버 또는 개인 Tailscale 네트워크에 연결 | SSH. Nimote Connect는 선택 사항 |
| **Connect / Tailscale**에서 페어링된 컴퓨터 선택 | 기기 연결 및 원격 접속을 켠 Nimote Connect |
| 파일 탐색, IDE 기능, 일반 SSH 터미널 | 인증된 SSH 연결. Host는 불필요 |
| 연결 해제 뒤 관리 세션 재개 | Nimote Connect와 함께 설치되는 Host 서비스 및 호환되는 Host 권한 |

Nimote Connect를 설치해도 관리형 네트워크 경로를 반드시 사용할 필요는 없습니다. 기존 SSH 경로를 사용하면서 Host 서비스를 설치하고 관리할 수 있습니다. 직접 SSH와 개인 Tailscale은 무료입니다. Android 및 iOS에서 관리형 공개 경로와 앱 내 Host 세션을 이용하려면 Pro가 필요합니다.

## 설치 및 연결

[Nimote Connect 설치](/ko/docs/connect) · [Host 설치 안내](/ko/docs/host/getting-started) · [패키지 호환성](/ko/docs/host/compatibility)

프로젝트가 있는 컴퓨터에 OS와 CPU에 맞는 Nimote Connect 패키지를 설치하세요. 지원되는 macOS 및 Linux에서는 NimoteCode가 SSH로 설치하거나 업데이트할 수 있습니다. Windows에서는 공개 CLI 패키지와 PowerShell 설치 프로그램을 사용합니다. 관리 작업이 실행 중일 때는 컴퓨터, SSH, Host 서비스를 계속 켜 두세요.

`nimoteconn` CLI로 Connect와 Host 상태를 확인하고 진단 정보를 만들 수 있습니다. Host 명령은 `nimoteconn host`를 통해 실행합니다. 데스크톱 GUI 제공 여부는 릴리스 패키지에 따라 다릅니다. 에이전트 및 작업 옵션은 Host 버전, 구성된 도구, 계정 권한에 따라 달라집니다.

## Host 모드 기능

Host 모드에서 호환되는 터미널과 에이전트 세션을 다시 열고, 작업 진행 상황과 승인 요청을 확인하며, 제공되는 검증 결과를 볼 수 있습니다. Host는 컴퓨터의 기존 프로젝트 파일과 도구를 사용합니다. 서비스나 운영체제를 다시 시작하면 기존 프로세스는 자동으로 복구되지 않습니다.

일부 기능은 설치된 Nimote Connect 패키지, 호환 Host 프로토콜, 구성된 에이전트 도구, Pro 권한에 따라 달라집니다. 일반 SSH 작업 공간, 파일 접근, 일반 터미널에는 Host가 필요하지 않습니다.
