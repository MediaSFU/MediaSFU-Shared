import { Socket } from 'socket.io-client';
import type { ShowAlert } from '../../types/types';
import { setBreakoutTimer, validateBreakoutRooms } from './breakoutTimer';



export interface HandleStartBreakoutOptions {
  socket: Socket;
  localSocket?: Socket;
  breakoutRooms: Array<Array<{ name: string; breakRoom?: number | null }>>;
  newParticipantAction: string;
  roomName: string;
  breakOutRoomStarted: boolean;
  breakOutRoomEnded: boolean;
  showAlert?: ShowAlert;
  updateBreakOutRoomStarted: (started: boolean) => void;
  updateBreakOutRoomEnded: (ended: boolean) => void;
  onBreakoutRoomsClose: () => void;
  meetingDisplayType: string;
  updateMeetingDisplayType: (displayType: string) => void;
  /** breakout-rooms-v2: keeps the display type to restore when breakouts end. */
  updatePrevMeetingDisplayType?: (displayType: string) => void;
  /** breakout-rooms-v2: timer length for a new start, in seconds (0 or unset: no timer; server bounds 60 s to 8 h). */
  durationSeconds?: number;
  /** breakout-rooms-v2: when set, the plan is checked first with the server's rules and reasons. */
  itemPageLimit?: number;
}

export type HandleStartBreakoutType = (options: HandleStartBreakoutOptions) => void;

/**
 * Handles the start of breakout rooms.
 * @function
 * @param {HandleStartBreakoutOptions} options - The options for starting breakout rooms.
 * @param {Socket} options.socket - The main socket instance.
 * @param {Socket} [options.localSocket] - The local socket instance (optional).
 * @param {Array<Array<{name: string, breakRoom: number | null}>>} options.breakoutRooms - The array of breakout rooms with participant data.
 * @param {string} options.newParticipantAction - The action to take for new participants.
 * @param {string} options.roomName - The name of the main room.
 * @param {boolean} options.breakOutRoomStarted - Whether breakout rooms have already started.
 * @param {boolean} options.breakOutRoomEnded - Whether breakout rooms have ended.
 * @param {ShowAlert} [options.showAlert] - Function to show alerts.
 * @param {Function} options.updateBreakOutRoomStarted - Function to update breakout room started state.
 * @param {Function} options.updateBreakOutRoomEnded - Function to update breakout room ended state.
 * @param {Function} options.onBreakoutRoomsClose - Function to close breakout rooms modal.
 * @param {string} options.meetingDisplayType - Current meeting display type.
 * @param {Function} options.updateMeetingDisplayType - Function to update meeting display type.
 * @returns {void}
 */
export const handleStartBreakout = ({
  socket,
  localSocket,
  breakoutRooms,
  newParticipantAction,
  roomName,
  breakOutRoomStarted,
  breakOutRoomEnded,
  showAlert,
  updateBreakOutRoomStarted,
  updateBreakOutRoomEnded,
  onBreakoutRoomsClose,
  meetingDisplayType,
  updateMeetingDisplayType,
  updatePrevMeetingDisplayType,
  durationSeconds,
  itemPageLimit,
}: HandleStartBreakoutOptions): void => {
  const emitName = breakOutRoomStarted && !breakOutRoomEnded ? 'updateBreakout' : 'startBreakout';
  if (itemPageLimit !== undefined) {
    const check = validateBreakoutRooms({ rooms: breakoutRooms, itemPageLimit, allowEmptyRooms: emitName === 'updateBreakout' });
    if (!check.ok) {
      showAlert?.({ message: check.reason || 'Rooms validation failed', type: 'danger' });
      return;
    }
  }
  const filteredBreakoutRooms = breakoutRooms.map((room) =>
    room.map(({ name, breakRoom }) => ({ name, breakRoom }))
  );

  const payload: Record<string, unknown> = { breakoutRooms: filteredBreakoutRooms, newParticipantAction, roomName };
  const timerSeconds = typeof durationSeconds === 'number' && durationSeconds > 0 ? durationSeconds : 0;
  if (emitName === 'startBreakout' && timerSeconds > 0) payload.durationSeconds = timerSeconds;

  socket.emit(
    emitName,
    payload,
    (response: { success: boolean; reason: string; endsAt?: number; serverNow?: number }) => {
      if (response.success) {
        showAlert?.({ message: 'Breakout rooms active', type: 'success' });
        if (emitName === 'startBreakout') {
          // The broadcast that follows sees breakouts already started, so keep the display type here.
          updatePrevMeetingDisplayType?.(meetingDisplayType);
          if (response.endsAt) setBreakoutTimer({ endsAt: response.endsAt, serverNow: response.serverNow, timerSeconds });
        }
        updateBreakOutRoomStarted(true);
        updateBreakOutRoomEnded(false);
        onBreakoutRoomsClose();
        if (meetingDisplayType !== 'all') {
          updateMeetingDisplayType('all');
        }
      } else {
        showAlert?.({ message: response.reason, type: 'danger' });
      }
    }
  );

  if (localSocket && localSocket.id) {
    try {
      localSocket.emit(
        emitName,
        { breakoutRooms: filteredBreakoutRooms, newParticipantAction, roomName },
        (response: { success: boolean; reason: string }) => {
          if (response.success) {
            // do nothing
          }
        }
      );
    } catch {
      console.log('Error starting local breakout rooms:');
    }
  }
};
