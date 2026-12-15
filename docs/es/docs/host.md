---
title: "Sesiones Host con Nimote Connect | NimoteCode"
description: "Usa por SSH el servicio Host instalado con Nimote Connect para conservar sesiones compatibles de terminal, tareas y agentes."
---

# Sesiones Host con Nimote Connect

Los paquetes compatibles de Nimote Connect para macOS y Linux instalan dos servicios por usuario: Connect gestiona la vinculación del equipo y el transporte público opcional; Host gestiona sesiones y flujos de GitHub Issue. Los paquetes publicados para Windows ofrecen actualmente la CLI `nimoteconn`. La interfaz gráfica solo se incluye cuando la versión lo indica expresamente.

## Connect y Host tienen funciones distintas

NimoteCode siempre usa SSH para autenticar el equipo y acceder al espacio remoto. Nimote Connect puede proporcionar una ruta de red opcional al servidor SSH de un ordenador vinculado. El servicio Host incluido se usa a través de la conexión SSH autenticada y puede mantener terminales, tareas y sesiones de Agent compatibles tras desconectar el teléfono.

| Necesidad | Qué usar |
| --- | --- |
| Conectarte a SSH o a tu propia red Tailscale | SSH; Nimote Connect es opcional |
| Elegir un ordenador vinculado en **Connect / Tailscale** | Nimote Connect con vinculación y acceso remoto activado |
| Explorar archivos, usar el IDE o abrir un terminal SSH normal | Una conexión SSH autenticada; Host no es necesario |
| Recuperar sesiones gestionadas tras desconectar | El servicio Host instalado por Nimote Connect y acceso Host compatible |

Instalar Nimote Connect no obliga a usar su ruta de red gestionada. Puede instalar y administrar Host mientras te conectas por una ruta SSH que ya controlas. SSH directo y Tailscale personal son gratuitos; la ruta pública gestionada y las sesiones Host en la app requieren Pro en Android e iOS.

## Instalar y conectar

[Instalar Nimote Connect](/es/docs/connect) · [Guía de Host](/es/docs/host/getting-started) · [Compatibilidad de paquetes](/es/docs/host/compatibility)

Instala Nimote Connect en el ordenador donde está el proyecto y elige el paquete según su sistema y CPU. En macOS y Linux compatibles, NimoteCode puede instalarlo o actualizarlo por SSH. En Windows se usa el paquete CLI publicado y su instalador de PowerShell. Mantén el ordenador, SSH y el servicio Host activos mientras haya trabajo gestionado en curso.

La CLI `nimoteconn` permite consultar el estado de Connect y Host y generar un diagnóstico. Los comandos Host se ejecutan mediante `nimoteconn host`. La interfaz gráfica depende del paquete publicado. Las opciones de agentes y tareas dependen de la versión de Host, las herramientas configuradas y los permisos de la cuenta.

## Qué ofrece el modo Host

El modo Host puede reabrir sesiones compatibles de terminal y Agent, mostrar el progreso y las aprobaciones de tareas y consultar los resultados de verificación disponibles. Host utiliza los archivos y las herramientas del ordenador. Si se reinicia el servicio o el sistema operativo, los procesos anteriores no se restauran automáticamente.

Algunas funciones dependen del paquete de Nimote Connect instalado, de un protocolo Host compatible, de las herramientas de Agent configuradas y del acceso Pro. Los espacios SSH normales, el acceso a archivos y los terminales comunes no necesitan Host.
