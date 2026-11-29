---
title: "Nimote Connect: 공용 포트 없이 SSH | NimoteCode"
description: "Nimote Connect 관리 경로로 공인 IP, 포트 포워딩 또는 별도 VPN 없이 페어링된 컴퓨터에 SSH 연결. 설치는 무료이며 Android 및 iOS의 관리 경로는 Pro가 필요합니다."
lastUpdated: "2026-11-28"
pageClass: "seo-product-guide"
---

# 공용 포트를 열지 않고 내 컴퓨터에 연결

Nimote Connect는 NimoteCode의 데스크톱 컴패니언입니다. 연결하려는 컴퓨터에 설치하고 계정과 페어링한 뒤 NimoteCode에서 해당 컴퓨터를 선택하세요. 관리 경로는 공인 IP, 포트 포워딩 또는 별도 VPN 없이 SSH 트래픽을 전달합니다.

```
휴대폰(NimoteCode)
  → Nimote Connect 관리 경로
  → 페어링된 컴퓨터(SSH 서버)
```

## 무료 기능과 Pro 기능

| 기능 | 무료 | Pro |
| --- | --- | --- |
| 접근 가능한 주소로 직접 SSH | 예 | 예 |
| 개인 Tailscale | 예 | 예 |
| Nimote Connect 관리 경로 | 아니요 | 예(Android 및 iOS) |
| NimoteHost 세션 | 아니요 | 예 |

Nimote Connect 설치는 무료입니다. 관리 경로와 앱 내 Host 세션에는 Pro가 필요합니다. 직접 SSH와 개인 Tailscale은 무료입니다.

## 세 단계로 설정

1. 컴퓨터에 macOS, Linux 또는 Windows용 Nimote Connect를 설치하세요. 패키지에는 `nimoteconn` CLI와 NimoteHost 서비스가 포함됩니다.
2. 컴퓨터를 Nimote 계정과 페어링하고 GUI 또는 CLI에서 공용 액세스를 켜세요.
3. NimoteCode의 **개발 머신 -> Connect / Tailscale**에서 페어링된 컴퓨터를 선택하고 해당 컴퓨터의 SSH 계정으로 로그인하세요. 첫 연결에서는 호스트 지문을 확인하세요.

Windows 패키지는 현재 CLI만 제공됩니다. [설치 가이드](/ko/docs/connect)에서 패키지 선택, 체크섬, 설치, 업데이트 및 제거를 확인하세요.

## 직접 관리하는 항목

- 관리 경로는 컴퓨터에 공용 SSH 인바운드 포트를 열지 않습니다.
- 로그인에는 계속 SSH 인증과 호스트 키 확인이 적용됩니다.
- 언제든 공용 액세스를 끄거나 `nimoteconn logout`으로 페어링을 해제할 수 있습니다.
- Host API는 루프백에서만 수신하며 Host 인증 정보는 컴퓨터에 남습니다.
- Nimote Connect는 범용 VPN이 아니라 페어링된 컴퓨터의 SSH 서버로 가는 경로를 제공합니다.

## Host로 세션 유지

Nimote Connect는 NimoteHost도 설치합니다. Host를 사용하면 관리 터미널, 작업 및 호환 Agent 세션이 클라이언트 연결이 끊긴 뒤에도 컴퓨터에서 계속 실행됩니다. 다시 연결해 출력을 확인하고 승인에 응답하세요. Host 세션에는 Pro가 필요합니다.

<div class="seo-cta">
  <p><strong>Nimote Connect 설정</strong></p>
  <p class="seo-cta-actions">
    <a href="/ko/docs/connect" class="home-page-btn primary">설치 가이드</a>
    <a href="/ko/download" class="home-page-btn secondary">NimoteCode 다운로드</a>
    <a href="/ko/pro" class="home-page-btn tertiary">무료 및 Pro</a>
  </p>
</div>
