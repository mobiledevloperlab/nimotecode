---
title: "Descargar e instalar Nimote Connect"
description: "Paquetes compatibles, instalación de GUI y CLI, acceso remoto y actualizaciones de Nimote Connect."
---

# Instalar Nimote Connect

Nimote Connect proporciona una ruta de red gestionada al servidor SSH del ordenador. Instálalo cuando quieras seleccionar ese equipo vinculado mediante la ruta gestionada en la lista **Connect / Tailscale** de NimoteCode. Si ya tienes una dirección SSH accesible, incluida tu propia IP de Tailscale o nombre MagicDNS, puedes usar SSH directamente sin Connect. Host funciona por separado y ofrece funciones avanzadas a través de SSH autenticado.

Seleccionar un equipo vinculado mediante la ruta gestionada de Connect requiere Pro en Android e iOS. La instalación del paquete de escritorio es gratuita. El SSH directo y Tailscale personal no requieren Connect ni Pro.

| Necesito… | Usa | ¿Pro? |
| --- | --- | --- |
| SSH desde el móvil a un ordenador ya accesible | SSH directo | Gratis |
| Llegar al ordenador a través de mi propia tailnet | Tailscale personal | Gratis |
| Llegar a un equipo vinculado sin IP pública, reenvío de puertos ni una VPN aparte | Ruta gestionada de Nimote Connect | Pro en Android e iOS |
| Mantener terminales, tareas y sesiones de Agent tras desconectarme | Host | Pro |


Para usar la conexión pública desde la lista de dispositivos vinculados de NimoteCode, instala Nimote Connect en el ordenador, vincúlalo a tu cuenta y activa el acceso remoto. Una dirección SSH pública que ya controlas, incluida una dirección Tailscale propia, puede usarse con SSH directo sin Connect.

Connect proporciona la ruta de red al servidor SSH del ordenador. Después de autenticarte puedes abrir espacios de trabajo remotos, archivos y terminales SSH. El modo Host es una opción independiente para tareas persistentes y sesiones de Agent; no es necesario para SSH público ni para el terminal. El paquete comercial actual también incluye el servicio Host.

| Función | Connect | Host |
| --- | --- | --- |
| Propósito | Llega al servidor SSH mediante una ruta Nimote vinculada | Mantiene terminales, tareas y Agents compatibles en el ordenador |
| Necesario para SSH directo o tu Tailscale | No | No |
| Necesario al elegir un equipo Connect vinculado | Sí | No |
| Necesario para sesiones Host gestionadas | El paquete lo instala, pero la ruta Connect es opcional si SSH ya es accesible | Sí |

Instalar el paquete no obliga a usar la ruta gestionada de Connect: puedes utilizar el servicio Host incluido a través de una ruta SSH que ya controles. Consulta [Sesiones Host](/es/docs/host) para los conceptos y [Instalar Connect para Host](/es/docs/host/getting-started) para la configuración desde la app.

<ConnectDownload />

Nimote Connect se conecta al ordenador mediante OpenSSH. Antes de empezar, confirma que el ordenador ha iniciado sesión, que OpenSSH Server está en ejecución y que puedes iniciar sesión con la misma cuenta desde NimoteCode.

La [página de versiones de Nimote Connect](https://github.com/mobiledevloperlab/nimote-connect/releases) ofrece paquetes CLI estables con Connect y Host para macOS, Linux y Windows en arm64 y amd64. Usa el paquete y el archivo `.sha256` de la misma versión. Elige `darwin-arm64` para Apple silicon, `darwin-amd64` para Intel Mac, `linux-amd64` para Linux x86_64, `linux-arm64` para Linux aarch64, `windows-amd64` para Windows x64 o `windows-arm64` para Windows ARM. La versión pública actual contiene paquetes CLI.

En macOS y Linux compatibles, conéctate primero por SSH en NimoteCode y elige **Máquinas → Host → Instalar Nimote Connect**. El asistente consulta las versiones en nimotecode.com y descarga y verifica el paquete de GitHub. En Windows, o si no puedes usar el asistente, instala manualmente.

En macOS, comprueba primero que `shasum -a 256 -c nimote-connect-*-darwin-*.tar.gz.sha256` termine en `OK`; en Linux usa `sha256sum -c nimote-connect-*-linux-*.tar.gz.sha256`. En Windows, compara `Get-FileHash .\nimote-connect-*-windows-*.zip -Algorithm SHA256` con el primer valor del archivo `.sha256`.

En macOS o Linux, extrae todo el paquete y ejecuta `./install.sh` como el usuario de escritorio, sin `sudo`. En Windows PowerShell, ejecuta `.\install.ps1` como el usuario actual. Activa OpenSSH, aprueba el código de vinculación y ejecuta `~/.local/bin/nimoteconn remote-access enable`. Solo si la versión indica que incluye la GUI de escritorio de NimoteConn, abre `~/Applications/NimoteConn.app` en macOS o ejecuta `~/.local/bin/nimoteconn gui --connect` en Linux.

Comandos CLI: `nimoteconn status` (servicio Connect), `nimoteconn host status` (Host), `nimoteconn remote-access status` (acceso público), `nimoteconn remote-access disable` (desactivar), `nimoteconn doctor` (diagnóstico), `nimoteconn restart` (reiniciar) y `nimoteconn logout` (desvincular). En Windows PowerShell, sustituye `nimoteconn` por `& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe"`. Cuando `remote-access status` indique que está listo o registrado, selecciona el equipo en **Connect / Tailscale** de NimoteCode.

Para actualizar, verifica y extrae el paquete nuevo y vuelve a ejecutar el instalador como el mismo usuario, después de terminar las tareas Host activas. Para conservar la vinculación, puedes usar `./install.sh --skip-login` en macOS/Linux o `.\install.ps1 -SkipLogin` en Windows. Consulta la [guía completa en inglés](/docs/connect) para todos los pasos.
