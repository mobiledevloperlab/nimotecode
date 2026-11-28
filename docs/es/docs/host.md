---
title: "Sesiones Host con Nimote Connect | NimoteCode"
description: "Mantén terminales, tareas y sesiones de Agent compatibles en tu equipo con el servicio Host incluido en Nimote Connect."
---

# Sesiones Host con Nimote Connect

Mantén terminales, tareas y sesiones de Agent compatibles en tu equipo con el servicio Host incluido en Nimote Connect.

Nimote Connect incluye el servicio NimoteHost que gestiona terminales, tareas y sesiones de Agent compatibles. Usa una cuenta SSH con acceso al proyecto y mantén el equipo y el servicio Host en ejecución. Las sesiones Host en la app requieren Pro.

## Connect y Host resuelven problemas distintos

SSH siempre proporciona el transporte y la autenticación. **Nimote Connect** es una ruta de red opcional hasta el servidor SSH; **NimoteHost** es un servicio opcional detrás de SSH que mantiene terminales, tareas y sesiones de Agent compatibles.

| Lo que quieres hacer | Lo que necesitas |
| --- | --- |
| Conectar a una dirección SSH o a tu propia red Tailscale | Solo SSH; la ruta Connect y Host son opcionales |
| Elegir un equipo vinculado en **Connect / Tailscale** | Nimote Connect vinculado a tu cuenta y acceso remoto activado |
| Usar archivos, el IDE o un terminal SSH normal | Una conexión SSH autenticada; Host no es necesario |
| Mantener terminales, tareas o Agents tras desconectar el móvil | NimoteHost después de autenticar SSH |
| Instalar desde la configuración Host de NimoteCode | El paquete Nimote Connect, que instala ambos servicios |

Las dos rutas son **NimoteCode → SSH directo / tu Tailscale → servidor SSH → Host opcional** y **NimoteCode → ruta Nimote Connect vinculada → servidor SSH → Host opcional**. Consulta la [instalación de Connect](/es/docs/connect) para configurar la ruta y la vinculación.

## Instalar Nimote Connect {#download-nimotehost}

[Instalar Nimote Connect](/es/docs/host/getting-started) · [Compatibilidad de paquetes](/es/docs/host/compatibility)

NimoteHost sigue disponible como proyecto de código abierto independiente. La instalación y actualización en NimoteCode usan Nimote Connect.

## Capacidades y ventajas de Host

Ejecuta en tu ordenador con sus archivos y herramientas habituales y consulta el progreso desde el móvil. Vuelve cuando el trabajo necesite una decisión o revisión.

| Capacidad | Ventaja |
| --- | --- |
| Terminales y tareas gestionadas | Ejecuta compilaciones, pruebas y scripts. Los procesos gestionados continúan al desconectar; reconecta para ver la salida y seguir trabajando. |
| Agents compatibles | Revisa conversaciones, herramientas y aprobaciones de Codex, Claude Code y OpenCode; envía indicaciones adicionales cuando se admita. |
| Sesiones y bandeja de tareas | Busca, filtra y fija trabajo para encontrar aprobaciones, fallos y resultados pendientes de revisión. |
| Verificación y revisión | Comprueba pruebas ejecutadas, códigos de salida y diffs. Envía Issues de GitHub con una política de publicación cuando el Host lo admita. |
| Tu entorno habitual | Usa el proyecto y sus herramientas en Linux, macOS o Windows mediante CLI o gestor de escritorio. |
| Código abierto | Inspecciona, compila y modifica todo el código de Host, añade integraciones y contribuye mejoras. |

Inicia las pruebas antes de salir y consulta el resultado más tarde, o atiende aprobaciones de un Agent y revisa el diff al terminar. Host y el ordenador deben seguir activos; reiniciarlos no restaura los procesos originales. Las funciones dependen del Host y las herramientas instaladas.

## NimoteCode y NimoteHost

NimoteCode es el cliente; NimoteHost ejecuta las tareas en tu ordenador. Host ofrece CLI y gestor de escritorio para Linux, macOS y Windows. Su código completo se ofrece bajo Apache-2.0 en [su repositorio](https://github.com/mobiledevloperlab/nimotehost); NimoteCode sigue siendo comercial y de código cerrado. Host también puede ejecutarse de forma independiente e integrarse por RPC, el cliente Go o MCP.

Host solo se alcanza después de autenticar SSH y no abre otro puerto Host público. SSH directo o una red Tailscale propia no requieren vincular Connect. La ruta Nimote Connect sí requiere vincular una cuenta Nimote y activar el acceso remoto. Las credenciales permanecen en el ordenador. Los comandos usan los permisos de la cuenta del sistema de Host; usa cuentas separadas si necesitas aislamiento.

 El modo Host requiere NimoteCode 2.4.1 o posterior; instalar el servicio no añade esta función a una aplicación antigua.

## Código completo: revisar, personalizar y contribuir

**Todo el código de NimoteHost se ofrece bajo Apache-2.0**, incluido el servicio, la CLI, el gestor de escritorio y los SDK de integración. Puedes revisar la ejecución, autenticación y persistencia, compilarlo y desplegarlo por tu cuenta. El cliente NimoteCode sigue siendo comercial y de código cerrado.

- Haz un Fork para modificar comportamiento, interfaz o despliegue. Mantén la compatibilidad de protocolo con la aplicación.
- Desarrolla plugins con `pkg/pluginsdk`, integra Go con `pkg/hostclient` y conecta RPC o MCP. MCP es de solo lectura por defecto; las escrituras requieren activación explícita.
- Abre Issues para problemas o propuestas y pull requests para correcciones, adaptadores de Agents, traducciones y documentación. Discute primero cambios grandes y ejecuta las comprobaciones de la guía.

[Código completo](https://github.com/mobiledevloperlab/nimotehost) · [Licencia](https://github.com/mobiledevloperlab/nimotehost/blob/master/LICENSE) · [Contribuir](https://github.com/mobiledevloperlab/nimotehost/blob/master/CONTRIBUTING.md) · [SDK de plugins](https://github.com/mobiledevloperlab/nimotehost/blob/master/docs/plugin-system/plugin-sdk.md)

### Implementación transparente y acceso controlado

Host usa SSH autenticado; su API HTTP autenticada solo escucha en loopback. Las credenciales Host permanecen en el ordenador y Host no añade un puerto API público. Si eliges la ruta Nimote Connect, Connect proporciona esa ruta de red por separado. Tú controlas dónde se ejecuta y puedes revisar el código.

Los comandos tienen los permisos de la cuenta del sistema de Host. Usa una cuenta adecuada, revisa permisos de Agents y plugins y actualiza dependencias. Las entradas del Agent y contexto del proyecto pueden enviarse al proveedor configurado. El código abierto permite revisión, pero no garantiza ausencia de vulnerabilidades ni una auditoría independiente completada. Consulta la [política y el reporte privado de seguridad](https://github.com/mobiledevloperlab/nimotehost/blob/master/SECURITY.md).

## Descarga e instalación {#host-install}

[Descarga e instalación](/es/docs/host/getting-started#host-install)

### Instalar desde código {#host-source}

[Descarga e instalación](/es/docs/host/getting-started#host-source)
