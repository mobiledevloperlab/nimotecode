---
title: Depuración | NimoteCode
description: "Configuración, procedimientos y referencia de la interfaz: Depuración."
---

# Depuración

<div class="doc-section">
<div class="doc-section__copy">

## Preparar una sesión de depuración

Se requieren un adaptador de depuración compatible y una configuración de inicio. Free incluye iniciar una sesión, avanzar paso a paso y consultar variables y la pila de llamadas; las expresiones y variables observadas requieren Pro. Abre el panel Debug y selecciona **Start Debug** tras configurar estos requisitos.

</div>

<div class="doc-screenshots">
  <DocScreenshot file="debugger-standby.png" caption="Panel Debug inactivo, sin sesión, variables ni pila de llamadas cargadas." />
</div>

</div>

## Inspeccionar un programa en pausa

Establezca un punto de interrupción y ejecute la sesión configurada. Cuando se detenga, examine **Variables**, **Watch** y **Call Stack**. Use los controles para continuar o avanzar paso a paso. Si la sesión no se inicia, compruebe el adaptador y el comando de inicio del host antes de cambiar los puntos de interrupción.
