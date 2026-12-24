---
name: nexora:timer
description: Manage time tracking timer
---

Check, start, or stop the time tracking timer.

## Arguments

- `$ARGUMENTS`: Optional — "start PM-42", "stop", or empty for status

## Execution

If no arguments or "status":
1. Call `nexora_timer_status` to list all open timers: the user's own, and those of the agents working for them. Returns an empty list when nothing is running.

If "start" with optional display ID:
1. Call `nexora_timer_start` with the display ID. It is recorded as agent time; several can run at once, one per work item. If the user asks to time their own work ("time me on PM-42"), pass `own_time: true`: they must be clocked in, and their running timer is paused. Auto-timer normally handles this on transition — only call this directly to override or for freelance work.

If "stop" with optional display ID:
1. Call `nexora_timer_stop` with the display ID to stop that specific timer. Omit `display_id` to stop the freelance timer. Pass `own_time: true` only to stop the user's own timer.
2. Show the logged duration
