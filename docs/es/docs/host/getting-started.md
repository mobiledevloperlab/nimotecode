---
title: "Instalar Nimote Connect para sesiones Host | NimoteCode"
description: "Instala Nimote Connect y usa por SSH el servicio Host incluido para gestionar sesiones remotas."
---

# Instalar Nimote Connect para sesiones Host

Nimote Connect incluye la CLI `nimoteconn` y los servicios Connect y Host. Connect gestiona la vinculación del equipo y el transporte público opcional. El servicio Host ofrece sesiones gestionadas mediante una conexión SSH autenticada. La ruta pública gestionada y las sesiones Host en Android e iOS requieren Pro.

## Instalar desde NimoteCode {#install-over-ssh}

En NimoteCode, abre **Machines**, selecciona la conexión SSH del ordenador y abre **Host**. Elige **Install Nimote Connect**. En sistemas macOS y Linux de 64 bits compatibles, el asistente descarga y verifica el paquete adecuado, lo instala por SSH y puede actualizarlo más adelante. Usa una cuenta SSH con acceso al proyecto. Mantén el ordenador y SSH activos mientras haya trabajo gestionado.

## Instalación manual {#host-install}

Descarga el archivo adecuado y su suma SHA-256 desde [Nimote Connect Releases](https://github.com/mobiledevloperlab/nimote-connect/releases). Verifica el archivo antes de extraerlo. Con el mismo usuario que utilizas para SSH, ejecuta `./install.sh` en macOS o Linux, o `.\install.ps1` en PowerShell de Windows. Los paquetes públicos actuales para Windows solo incluyen CLI; la GUI depende del paquete publicado.

Usa `nimoteconn host status` para consultar el servicio y `nimoteconn doctor` para generar un diagnóstico. Las opciones de Host dependen del paquete instalado, las herramientas configuradas y los permisos de la cuenta.

[Sesiones Host](/es/docs/host) · [Compatibilidad de paquetes](/es/docs/host/compatibility) · [Configuración de Nimote Connect](/es/docs/connect)
