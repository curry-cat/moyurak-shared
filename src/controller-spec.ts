import {
  BUTTON_LIMIT,
  CONTROLLER_KIND,
  isAllowedKey,
  PLAYER_LIMIT,
  SPECIAL_KEY,
  TILT_DEFAULT,
  valuesOf,
  type ControllerKind,
} from './constants';

export const CONTROLLER_SPEC_VERSION = 1 as const;
export const PAD_TYPE = { STICK_8WAY: 'stick-8way' } as const;

export interface PadSpec {
  type: typeof PAD_TYPE.STICK_8WAY;
  keys: { up: string; down: string; left: string; right: string };
}
export interface ButtonSpec {
  id: string;
  label: string;
  key: string;
}
export interface TiltSpec {
  mode: string;
  rangeDeg: number;
  deadzoneDeg: number;
}
export interface ControllerSpec {
  specVersion: typeof CONTROLLER_SPEC_VERSION;
  layout: ControllerKind;
  players: { min: number; max: number };
  pad: PadSpec | null;
  buttons: ButtonSpec[];
  tilt: TiltSpec | null;
}

export type SpecValidation = { ok: true; spec: ControllerSpec } | { ok: false; errors: string[] };

/** 기본 버튼 이름 */
const DEFAULT_BUTTON = {
  A: { id: 'a', label: 'A', key: SPECIAL_KEY.SPACE },
  B: { id: 'b', label: 'B', key: 'x' },
  START: { id: 'start', label: 'START', key: SPECIAL_KEY.ENTER },
  MAIN: { id: 'main', label: '터치', key: SPECIAL_KEY.SPACE },
} as const;

/** 검증 오류 문구 */
const SPEC_ERROR = {
  NOT_OBJECT: '명세가 객체가 아니에요.',
  VERSION: 'specVersion: 지원하지 않는 버전이에요.',
  LAYOUT: 'layout: 알 수 없는 컨트롤러 모양이에요.',
  PLAYERS: 'players: 인원은 1~4 이고 min 은 max 보다 클 수 없어요.',
  PAD_REQUIRED: 'pad: stick 모양에는 방향 패드가 필요해요.',
  PAD_KEY: 'pad.keys: 허용하지 않는 키예요.',
  TILT_REQUIRED: 'tilt: tilt 모양에는 기울기 옵션이 필요해요.',
  TILT_VALUE: 'tilt: 기울기 옵션 값이 올바르지 않아요.',
  BUTTONS_REQUIRED: 'buttons: 이 모양에는 버튼이 하나 이상 필요해요.',
  BUTTONS_TOO_MANY: `buttons: 버튼은 최대 ${BUTTON_LIMIT}개예요.`,
  BUTTON_KEY: (i: number) => `buttons[${i}].key: 허용하지 않는 키예요.`,
  BUTTON_FIELD: (i: number) => `buttons[${i}]: id 와 label 이 필요해요.`,
  BUTTON_DUP: (i: number) => `buttons[${i}].id: 같은 id 가 이미 있어요.`,
} as const;

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** 컨트롤러 모양별 기본 명세를 만든다. 인원은 1~4 로 맞춘다. */
export function buildDefaultSpec(kind: ControllerKind, maxPlayers: number): ControllerSpec {
  const spec: ControllerSpec = {
    specVersion: CONTROLLER_SPEC_VERSION,
    layout: kind,
    players: { min: PLAYER_LIMIT.MIN, max: clamp(maxPlayers, PLAYER_LIMIT.MIN, PLAYER_LIMIT.MAX) },
    pad: null,
    buttons: [],
    tilt: null,
  };
  switch (kind) {
    case CONTROLLER_KIND.STICK:
      spec.pad = {
        type: PAD_TYPE.STICK_8WAY,
        keys: { up: SPECIAL_KEY.UP, down: SPECIAL_KEY.DOWN, left: SPECIAL_KEY.LEFT, right: SPECIAL_KEY.RIGHT },
      };
      spec.buttons = [{ ...DEFAULT_BUTTON.A }, { ...DEFAULT_BUTTON.B }, { ...DEFAULT_BUTTON.START }];
      break;
    case CONTROLLER_KIND.ONE_TOUCH:
      spec.buttons = [{ ...DEFAULT_BUTTON.MAIN }];
      break;
    case CONTROLLER_KIND.TILT:
      spec.tilt = { mode: TILT_DEFAULT.MODE, rangeDeg: TILT_DEFAULT.RANGE_DEG, deadzoneDeg: TILT_DEFAULT.DEADZONE_DEG };
      spec.buttons = [{ ...DEFAULT_BUTTON.START }];
      break;
    case CONTROLLER_KIND.CUSTOM:
      spec.buttons = [{ ...DEFAULT_BUTTON.A }];
      break;
  }
  return spec;
}

/** 컨트롤러 명세가 규칙에 맞는지 검사한다. 오류는 모두 모아서 돌려준다. */
export function validateControllerSpec(input: unknown): SpecValidation {
  if (!isRecord(input)) return { ok: false, errors: [SPEC_ERROR.NOT_OBJECT] };
  const errors: string[] = [];

  if (input.specVersion !== CONTROLLER_SPEC_VERSION) errors.push(SPEC_ERROR.VERSION);

  const layout = input.layout;
  const layoutOk = typeof layout === 'string' && (valuesOf(CONTROLLER_KIND) as string[]).includes(layout);
  if (!layoutOk) errors.push(SPEC_ERROR.LAYOUT);

  const players = input.players;
  const playersOk =
    isRecord(players) &&
    Number.isInteger(players.min) &&
    Number.isInteger(players.max) &&
    (players.min as number) >= PLAYER_LIMIT.MIN &&
    (players.max as number) <= PLAYER_LIMIT.MAX &&
    (players.min as number) <= (players.max as number);
  if (!playersOk) errors.push(SPEC_ERROR.PLAYERS);

  const buttons = Array.isArray(input.buttons) ? input.buttons : [];
  if (buttons.length > BUTTON_LIMIT) errors.push(SPEC_ERROR.BUTTONS_TOO_MANY);
  const seenIds = new Set<string>();
  buttons.forEach((button, i) => {
    if (!isRecord(button) || typeof button.id !== 'string' || typeof button.label !== 'string' || !button.id || !button.label) {
      errors.push(SPEC_ERROR.BUTTON_FIELD(i));
      return;
    }
    if (seenIds.has(button.id)) errors.push(SPEC_ERROR.BUTTON_DUP(i));
    seenIds.add(button.id);
    if (!isAllowedKey(button.key)) errors.push(SPEC_ERROR.BUTTON_KEY(i));
  });

  // 모양별 필수 항목
  if (layout === CONTROLLER_KIND.STICK) {
    const pad = input.pad;
    if (!isRecord(pad) || pad.type !== PAD_TYPE.STICK_8WAY || !isRecord(pad.keys)) {
      errors.push(SPEC_ERROR.PAD_REQUIRED);
    } else if (!['up', 'down', 'left', 'right'].every((d) => isAllowedKey((pad.keys as Record<string, unknown>)[d]))) {
      errors.push(SPEC_ERROR.PAD_KEY);
    }
  }
  if (layout === CONTROLLER_KIND.TILT) {
    const tilt = input.tilt;
    if (!isRecord(tilt)) errors.push(SPEC_ERROR.TILT_REQUIRED);
    else if (typeof tilt.rangeDeg !== 'number' || typeof tilt.deadzoneDeg !== 'number' || tilt.rangeDeg <= tilt.deadzoneDeg || tilt.deadzoneDeg < 0) {
      errors.push(SPEC_ERROR.TILT_VALUE);
    }
  }
  if ((layout === CONTROLLER_KIND.ONE_TOUCH || layout === CONTROLLER_KIND.CUSTOM) && buttons.length === 0) {
    errors.push(SPEC_ERROR.BUTTONS_REQUIRED);
  }

  return errors.length === 0 ? { ok: true, spec: input as unknown as ControllerSpec } : { ok: false, errors };
}
