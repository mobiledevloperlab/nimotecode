---
title: Descargar NimoteCode | IDE móvil para Android e iOS
description: Descarga NimoteCode, el espacio de trabajo de desarrollo con IA móvil para proyectos locales y SSH. Edita, ejecuta, revisa y verifica proyectos desde Android, iPhone o iPad.
lastUpdated: "2026-12-02"
---

<DownloadPage />

## Elige la configuración adecuada

La versión estable actual es **NimoteCode 2.5.0**, publicada el 29 de noviembre de 2026. Instala primero la app móvil y decide dónde se ejecutarán el proyecto y sus herramientas de línea de comandos.

| Plataforma | Requisito mínimo | Qué funciona en el dispositivo |
| --- | --- | --- |
| Android | Android 7.0 o posterior | Edición local; Local Linux requiere Android 8+ y ARM64 o x86_64 de 64 bits |
| iPhone | iOS 15.6 o posterior | Edición de archivos locales e interfaz de NimoteCode |
| iPad | iPadOS 15.6 o posterior | Edición local e interfaz para tablet |

No necesitas ordenador para editar archivos del dispositivo. Un Android compatible también puede ejecutar el entorno opcional Local Linux basado en Ubuntu sin root. iPhone y iPad no incluyen Local Linux. Para ejecutar comandos del proyecto necesitas Android Local Linux u otro ordenador/servidor conectado por SSH.

| Conexión | Cuándo usarla | Requisito |
| --- | --- | --- |
| Local | El proyecto está en el móvil o tablet | Sin ordenador; una carpeta local no aporta por sí sola una cadena de herramientas Linux |
| SSH directo o Tailscale personal | Ya tienes un host de desarrollo accesible | Servidor SSH y tu propia red; disponible en Free |
| Nimote Connect | No quieres IP pública, reenvío de puertos ni otra VPN | Nimote Connect y SSH en el ordenador; la ruta gestionada requiere Pro |

## Free, Pro, prueba y costes de IA

Free incluye espacios locales y SSH, Git básico, dos terminales activos, LSP y depuración básicos, Android Local Linux básico, AI Chat y 10 tareas diarias del Agent integrado. Pro añade Git/GitHub avanzado, más terminales, sesiones Host, la ruta gestionada de Nimote Connect, Docker, herramientas avanzadas de lenguaje/depuración y tareas ilimitadas del Agent integrado. Consulta [Free y Pro](/es/pro). La app muestra planes, precios regionales y elegibilidad. Una cuenta elegible puede reclamar una **prueba Pro de 14 días** y vuelve a Free si después no tiene otro acceso Pro válido.

La IA usa BYOK: configura tus credenciales o un endpoint compatible accesible, como Ollama. El proveedor cobra el uso por separado; no se incluyen créditos de modelos ni un modelo de IA local para el teléfono.

Consulta las [notas de 2.5.0](/es/releases/2.5.0), [todas las versiones](/es/releases/) y los [activos oficiales y sumas de verificación en GitHub](https://github.com/mobiledevloperlab/nimotecode/releases/tag/v2.5.0).

<div class="download-page">
<section style="margin-top: var(--nimote-space-10)">
  <div class="download-page__section-heading">
    <div><h2>Componente de escritorio</h2><p>Instala Nimote Connect en el ordenador que quieras alcanzar. Incluye NimoteHost.</p></div>
    <a class="download-page__releases" href="/es/docs/connect">Guía de instalación <span aria-hidden="true">↗</span></a>
  </div>
  <div class="download-page__platforms" style="grid-template-columns: 1fr">
    <a class="download-page__platform" href="https://github.com/mobiledevloperlab/nimote-connect/releases" target="_blank" rel="noopener noreferrer">
      <span><strong>Nimote Connect</strong><span>macOS · Linux · Windows · CLI nimoteconn</span></span>
      <svg class="download-page__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" /></svg>
    </a>
  </div>
  <p class="download-page__note">Instalación gratuita. La ruta gestionada requiere Pro en Android e iOS; SSH directo y Tailscale personal son gratuitos.</p>
</section>
</div>
