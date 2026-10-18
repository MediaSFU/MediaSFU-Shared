import type { Participant } from '../../types/shared-base-types';

/**
 * The name to show people for a room member: the readable `displayName` the server stores (up to 80 characters)
 * when present, otherwise the member `name`. Use it for labels, initials and notices only; keep matching, keys and
 * socket payloads on `name`, which is the member identity.
 *
 * Pass a participant, or a member name plus the room roster to look it up.
 */
export function participantLabel(
  member: Pick<Participant, 'name' | 'displayName'> | string | null | undefined,
  participants?: ReadonlyArray<Pick<Participant, 'name' | 'displayName'>>,
): string {
  if (member == null) return '';
  const name = typeof member === 'string' ? member : member.name;
  const found = typeof member === 'string' ? participants?.find((p) => p.name === member) : member;
  const display = typeof found?.displayName === 'string' ? found.displayName.trim() : '';
  return display || name || '';
}
