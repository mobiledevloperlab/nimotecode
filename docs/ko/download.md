---
title: NimoteCode 다운로드 | Android 및 iOS 모바일 IDE
description: NimoteCode 모바일 AI 개발 작업 공간을 다운로드하세요. Android, iPhone, iPad에서 로컬 또는 SSH 프로젝트를 편집, 실행, 검토할 수 있습니다.
lastUpdated: "2026-12-02"
---

<DownloadPage />

## 알맞은 설치 방식 선택

현재 안정 버전은 2026년 11월 29일에 공개된 **NimoteCode 2.5.0**입니다. 모바일 앱을 설치한 뒤 프로젝트와 명령줄 도구를 어디에서 실행할지 선택하세요.

| 플랫폼 | 최소 요구 사항 | 기기에서 실행되는 기능 |
| --- | --- | --- |
| Android | Android 7.0 이상 | 로컬 파일 편집. Local Linux는 Android 8+ 64비트 ARM64/x86_64 필요 |
| iPhone | iOS 15.6 이상 | 로컬 파일 편집과 NimoteCode UI |
| iPad | iPadOS 15.6 이상 | 로컬 파일 편집과 태블릿 UI |

기기 파일만 편집한다면 컴퓨터가 필요하지 않습니다. 지원되는 Android 기기에서는 루팅 없이 Ubuntu 기반 Local Linux도 사용할 수 있습니다. iPhone과 iPad에는 Local Linux가 없습니다. 프로젝트 명령을 실행하려면 Android Local Linux 또는 SSH로 연결할 컴퓨터/서버가 필요합니다.

| 연결 방식 | 적합한 상황 | 요구 사항 |
| --- | --- | --- |
| Local | 프로젝트가 휴대폰이나 태블릿에 있음 | 컴퓨터 불필요. 로컬 폴더만으로 Linux 도구 체인이 생기지는 않음 |
| 직접 SSH / 개인 Tailscale | 접근 가능한 개발 호스트가 있음 | SSH 서버와 직접 구성한 네트워크. Free에서 사용 가능 |
| Nimote Connect | 공인 IP, 포트 포워딩, 별도 VPN 없이 접속 | 컴퓨터에 Nimote Connect와 SSH. 관리 경로는 Pro 필요 |

## Free, Pro, 체험 및 AI 비용

Free에는 로컬/SSH 작업 공간, 기본 Git, 활성 터미널 2개, 기본 LSP와 디버깅, 기본 Android Local Linux, AI Chat, 하루 10회 내장 Agent 작업이 포함됩니다. Pro는 고급 Git/GitHub, 더 많은 터미널, Host 세션, Nimote Connect 관리 경로, Docker, 고급 언어/디버거 도구, 무제한 내장 Agent 작업을 추가합니다. 전체 비교는 [Free와 Pro](/ko/pro)를 확인하세요. 사용 가능한 요금제, 지역 가격, 체험 자격은 앱에 표시됩니다. 자격이 있는 계정은 **14일 Pro 체험**을 받을 수 있으며 다른 유효한 Pro 권한이 없으면 종료 후 Free로 돌아갑니다.

AI는 BYOK 방식입니다. 자체 제공자 자격 증명이나 접근 가능한 Ollama 같은 호환 엔드포인트를 설정합니다. 모델 사용료는 제공자가 별도로 청구하며 모델 크레딧이나 휴대폰에서 실행되는 로컬 AI 모델은 포함되지 않습니다.

[2.5.0 릴리스 노트](/ko/releases/2.5.0), [전체 릴리스](/ko/releases/), [공식 GitHub 자산과 체크섬](https://github.com/mobiledevloperlab/nimotecode/releases/tag/v2.5.0)을 확인할 수 있습니다.

<div class="download-page">
<section style="margin-top: var(--nimote-space-10)">
  <div class="download-page__section-heading">
    <div><h2>데스크톱 구성 요소</h2><p>연결하려는 컴퓨터에 Nimote Connect를 설치하세요. NimoteHost가 포함됩니다.</p></div>
    <a class="download-page__releases" href="/ko/docs/connect">설치 가이드 <span aria-hidden="true">↗</span></a>
  </div>
  <div class="download-page__platforms" style="grid-template-columns: 1fr">
    <a class="download-page__platform" href="https://github.com/mobiledevloperlab/nimote-connect/releases" target="_blank" rel="noopener noreferrer">
      <span><strong>Nimote Connect</strong><span>macOS · Linux · Windows · CLI nimoteconn</span></span>
      <svg class="download-page__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" /></svg>
    </a>
  </div>
  <p class="download-page__note">설치는 무료입니다. 관리 공용 경로를 사용하려면 Android 및 iOS에서 Pro가 필요합니다. 직접 SSH와 개인 Tailscale은 무료입니다.</p>
</section>
</div>
