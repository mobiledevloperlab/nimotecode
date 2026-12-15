---
title: "Estado del servicio y actualizaciones | Host"
description: "Comprueba los servicios de Nimote Connect y actualiza el servicio Host incluido."
---

# Estado del servicio y actualizaciones

Ejecuta estos comandos en el equipo donde instalaste Nimote Connect, con la misma cuenta de usuario. La CLI está en `~/.local/bin/nimoteconn` en macOS y Linux, y en `%LOCALAPPDATA%\NimoteConnect\nimoteconn.exe` en Windows.

```sh
~/.local/bin/nimoteconn status
~/.local/bin/nimoteconn host status
```

En Windows PowerShell:

```powershell
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" status
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" host status
```

El primer comando comprueba el servicio Connect y el segundo, el servicio Host incluido. Si la CLI está en `PATH`, puedes usar `nimoteconn` en lugar de la ruta completa.

## Actualizar Nimote Connect

Finaliza las tareas activas de Host antes de actualizar. En equipos macOS y Linux compatibles, usa la opción de actualización de Nimote Connect en NimoteCode. Para instalar o desinstalar manualmente, sigue la [guía de Nimote Connect](/es/docs/connect) con la cuenta de instalación original.

[Nimote Connect Releases](https://github.com/mobiledevloperlab/nimote-connect/releases) · [Descripción del servicio Host](/es/docs/host)
