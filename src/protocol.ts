import type { ControllerKind, ValueOf } from './constants';

/**
 * 폰 · 서버 · 호스트(플레이 화면) 사이의 WebSocket 메시지 규약.
 * 전송 방식(WebSocket, 나중의 블루투스 등)과 무관하게 이 메시지만 지키면 된다.
 */

/** 접속하는 쪽의 역할 */
export const ROLE = { HOST: 'host', PHONE: 'phone' } as const;
export type Role = ValueOf<typeof ROLE>;

/** 메시지 종류 */
export const MESSAGE_TYPE = {
  HELLO: 'hello',
  KEY: 'key',
  AXIS: 'axis',
  PING: 'ping',
  ASSIGNED: 'assigned',
  LAYOUT: 'layout',
  FULL: 'full',
  LOCKED: 'locked',
  CLOSED: 'closed',
  PLAYER_JOINED: 'player_joined',
  PLAYER_LEFT: 'player_left',
  LOCK: 'lock',
  KICK: 'kick',
} as const;
export type MessageType = ValueOf<typeof MESSAGE_TYPE>;

/** 호스트가 받는 입력 중계 메시지의 `eventType` */
export const HOST_EVENT_TYPE = 'controller' as const;

/** 게임 iframe 과 주고받는 메시지의 `eventType` (게임 쪽 컨트롤러 SDK 와 같은 값) */
export const GAME_EVENT = {
  CONTROLLER: 'moyurakController',
  CONTROLLER_LAYOUT: 'moyurakControllerLayout',
} as const;

/** 게임에 보내는 컨트롤러 메시지의 종류 */
export const GAME_MESSAGE_TYPE = { KEY: 'key', AXIS: 'axis', HELLO: 'hello' } as const;

/** WebSocket 종료 코드 (api.md) */
export const CLOSE_CODE = {
  BAD_HELLO: 4001,
  PAIR_NOT_FOUND: 4002,
  LOCKED: 4003,
  FULL: 4004,
  RATE_LIMITED: 4008,
  NO_HOST: 4009,
} as const;

/** 닫힘 사유 (`closed` 메시지의 reason) */
export const CLOSE_REASON = {
  HOST_LEFT: 'host_left',
  HOST_CLOSED: 'host_closed',
  IDLE: 'idle',
  KICKED: 'kicked',
  EXPIRED: 'expired',
  ADMIN: 'admin',
} as const;
export type CloseReason = ValueOf<typeof CLOSE_REASON>;

// ── 연결 직후 첫 메시지 ─────────────────────────────────────

export interface HostHello {
  type: typeof MESSAGE_TYPE.HELLO;
  role: typeof ROLE.HOST;
  sessionIdx: string;
  token: string;
}
export interface PhoneHello {
  type: typeof MESSAGE_TYPE.HELLO;
  role: typeof ROLE.PHONE;
  pairCode: string;
}
export type Hello = HostHello | PhoneHello;

// ── 폰 → 서버 ──────────────────────────────────────────────

export interface KeyMessage {
  type: typeof MESSAGE_TYPE.KEY;
  key: string;
  down: boolean;
}
export interface AxisMessage {
  type: typeof MESSAGE_TYPE.AXIS;
  x: number;
  y: number;
}
export interface PingMessage {
  type: typeof MESSAGE_TYPE.PING;
}
export type PhoneMessage = KeyMessage | AxisMessage | PingMessage;

// ── 서버 → 폰 ──────────────────────────────────────────────

export type ServerToPhone =
  | { type: typeof MESSAGE_TYPE.ASSIGNED; player: number; max: number }
  | { type: typeof MESSAGE_TYPE.LAYOUT; layout: ControllerKind | string }
  | { type: typeof MESSAGE_TYPE.FULL }
  | { type: typeof MESSAGE_TYPE.LOCKED }
  | { type: typeof MESSAGE_TYPE.CLOSED; reason?: CloseReason };

// ── 서버 → 호스트 ──────────────────────────────────────────

export type ControllerRelay =
  | { eventType: typeof HOST_EVENT_TYPE; type: typeof MESSAGE_TYPE.KEY; key: string; down: boolean; player: number }
  | { eventType: typeof HOST_EVENT_TYPE; type: typeof MESSAGE_TYPE.AXIS; x: number; y: number; player: number };

export type ServerToHost =
  | ControllerRelay
  | { type: typeof MESSAGE_TYPE.PLAYER_JOINED; player: number }
  | { type: typeof MESSAGE_TYPE.PLAYER_LEFT; player: number }
  | { type: typeof MESSAGE_TYPE.CLOSED; reason: CloseReason };

// ── 호스트 → 서버 ──────────────────────────────────────────

export type HostToServer =
  | { type: typeof MESSAGE_TYPE.LAYOUT; layout: string }
  | { type: typeof MESSAGE_TYPE.LOCK; locked: boolean }
  | { type: typeof MESSAGE_TYPE.KICK; player: number };

// ── 게임(iframe) ↔ 호스트 ─────────────────────────────────

/** 호스트가 게임 iframe 에 보내는 컨트롤러 메시지 */
export type GameControllerMessage =
  | { eventType: typeof GAME_EVENT.CONTROLLER; type: typeof GAME_MESSAGE_TYPE.KEY; key: string; down: boolean; player: number }
  | { eventType: typeof GAME_EVENT.CONTROLLER; type: typeof GAME_MESSAGE_TYPE.AXIS; x: number; y: number; player: number }
  | { eventType: typeof GAME_EVENT.CONTROLLER; type: typeof GAME_MESSAGE_TYPE.HELLO };

/** 게임이 호스트에 보내는 컨트롤러 모양 알림 */
export interface GameLayoutMessage {
  eventType: typeof GAME_EVENT.CONTROLLER_LAYOUT;
  layout: string;
}
