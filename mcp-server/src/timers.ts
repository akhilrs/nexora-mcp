import type { NexoraClient } from './client.js';
import { NexoraApiError, NotFoundError } from './errors.js';
import type { TimeEntry } from './types.js';

/**
 * A person has one running timer of their own. Timers started here are agent timers unless
 * `ownTime`: several run at once, one per work item, next to the person's own.
 */
export function startTimer(
  client: NexoraClient,
  args: { projectId: string; workItemId?: string; description?: string; ownTime?: boolean },
): Promise<TimeEntry> {
  return client.post<TimeEntry>('/time-entries/timer/start', {
    project_id: args.projectId,
    work_item_id: args.workItemId,
    description: args.description,
    own_time: args.ownTime ?? false,
  });
}

/**
 * Stop the agent's timer on a work item (null = no work item), or the person's own with
 * `ownTime`. Never the other kind: the server alone would fall back to it.
 */
export async function stopTimer(
  client: NexoraClient,
  workItemId: string | null,
  ownTime = false,
): Promise<TimeEntry> {
  const open = (await client.get<TimeEntry[]>('/time-entries/my-active-timers')) ?? [];
  const here = open.filter((t) => (t.work_item_id ?? null) === workItemId);
  // is_agent is missing on older servers, where there is only one kind.
  const timer = here.find((t) => t.is_agent === undefined || t.is_agent !== ownTime);
  if (!timer) {
    if (here.length === 0) throw new NotFoundError('No timer is open there.');
    throw new NexoraApiError(
      ownTime
        ? "Only an agent's timer is open there. Leave out own_time to stop it."
        : "Only the user's own timer is open there. Stop it with own_time, if they ask you to.",
      409,
      'OTHER_TIMER',
    );
  }
  return client.post<TimeEntry>('/time-entries/timer/stop', {
    work_item_id: workItemId,
    entry_id: timer.id,
  });
}
