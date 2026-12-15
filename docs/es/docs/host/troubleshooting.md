---
title: "Solución de problemas | Host"
description: "Host: guía de solución de problemas."
---

# Solución de problemas

Comprueba primero el SSH normal. Usa una dirección SSH accesible o elige un dispositivo vinculado disponible en Máquinas. El acceso público de Nimote Connect requiere vincular el equipo y activar el acceso remoto.

## Si no conecta

Primero comprueba SSH normal. Si Host no aparece, revisa la cuenta, instalación y PATH; en Windows, el discovery.json del mismo usuario. Si el protocolo no coincide, actualiza app y Host a versiones compatibles.

Una salida visible puede ser historial cargado: verifica conexión y proceso antes de escribir. Revisa que la carpeta remota exista y sea accesible. Si no sabes si una creación terminó, busca la sesión original antes de repetirla. Termina el trabajo activo antes de reiniciar, actualizar o detener Host.

Para un servicio instalado, usa `nimoteconn host deploy status` y `nimoteconn host deploy start`. Si Host no detecta un agente instalado y autenticado en el equipo, ejecuta `nimoteconn host tools refresh` y después `nimoteconn host agents`.

[SSH](/es/docs/ssh) · [Agent](/es/docs/ai) · [Tareas](/es/docs/tasks)

[Resumen](/es/docs/host) · [Hardware y selección de paquetes](/es/docs/host/compatibility)
