---
title: "Nimote Connect: SSH público a tu ordenador | NimoteCode"
description: "Conecta tu móvil con un equipo vinculado sin IP pública, reenvío de puertos ni una VPN aparte. La instalación es gratuita; la ruta gestionada requiere Pro en Android e iOS."
lastUpdated: "2026-11-28"
pageClass: "seo-product-guide"
---

# Llega a tu ordenador sin abrir un puerto

Nimote Connect es el componente de escritorio de NimoteCode. Instálalo en el ordenador al que quieras llegar, vincúlalo a tu cuenta y selecciona ese equipo en NimoteCode. La ruta gestionada transporta SSH sin IP pública, reenvío de puertos ni una VPN aparte.

```
Móvil (NimoteCode)
  → Ruta gestionada de Nimote Connect
  → Equipo vinculado (servidor SSH)
```

## Qué es gratis y qué requiere Pro

| Capacidad | Gratis | Pro |
| --- | --- | --- |
| SSH directo a una dirección accesible | Sí | Sí |
| Tailscale personal | Sí | Sí |
| Ruta gestionada de Nimote Connect | No | Sí, en Android e iOS |
| Sesiones NimoteHost | No | Sí |

Instalar Nimote Connect es gratis. La ruta gestionada y las sesiones Host de la app requieren Pro. SSH directo y Tailscale personal siguen siendo gratuitos.

## Configuración en tres pasos

1. Instala Nimote Connect para macOS, Linux o Windows en el ordenador. El paquete incluye la CLI `nimoteconn` y el servicio NimoteHost.
2. Vincula el ordenador a tu cuenta Nimote y activa el acceso público en la GUI o la CLI.
3. En NimoteCode, abre **Máquinas -> Connect / Tailscale**, selecciona el equipo vinculado e inicia sesión con una cuenta SSH de ese ordenador. Verifica la huella del host en la primera conexión.

El paquete de Windows es solo CLI. La [guía de instalación](/es/docs/connect) cubre la selección de paquetes, las sumas de verificación, la instalación, las actualizaciones y la eliminación.

## Qué sigue bajo tu control

- La ruta no abre un puerto SSH público de entrada en el ordenador.
- La autenticación SSH y la verificación de la clave del host siguen protegiendo el acceso.
- Puedes desactivar el acceso público en cualquier momento o ejecutar `nimoteconn logout` para desvincular el equipo.
- La API de Host solo escucha en loopback y las credenciales de Host permanecen en el ordenador.
- Nimote Connect no es una VPN de propósito general; proporciona una ruta al servidor SSH del equipo vinculado.

## Mantén las sesiones con Host

Nimote Connect también instala NimoteHost. Con Host, los terminales gestionados, las tareas y las sesiones de Agent compatibles siguen ejecutándose en el ordenador después de desconectar el cliente. Reconecta para revisar la salida y responder a las aprobaciones. Las sesiones Host requieren Pro.

<div class="seo-cta">
  <p><strong>Configura Nimote Connect</strong></p>
  <p class="seo-cta-actions">
    <a href="/es/docs/connect" class="home-page-btn primary">Guía de instalación</a>
    <a href="/es/download" class="home-page-btn secondary">Descargar NimoteCode</a>
    <a href="/es/pro" class="home-page-btn tertiary">Gratis y Pro</a>
  </p>
</div>
