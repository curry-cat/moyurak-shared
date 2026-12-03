import { describe, expect, test } from 'bun:test';
import { CONTROLLER_KIND, PLAYER_LIMIT, SPECIAL_KEY } from './constants';
import { buildDefaultSpec, validateControllerSpec } from './controller-spec';

describe('buildDefaultSpec', () => {
  test('stick 은 방향 패드와 버튼 3개(A·B·START)를 가진다', () => {
    const spec = buildDefaultSpec(CONTROLLER_KIND.STICK, 4);
    expect(spec.layout).toBe('stick');
    expect(spec.players).toEqual({ min: 1, max: 4 });
    expect(spec.pad?.keys).toEqual({ up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' });
    expect(spec.buttons.map((b) => b.id)).toEqual(['a', 'b', 'start']);
    expect(spec.tilt).toBeNull();
  });

  test('one-touch 는 Space 버튼 하나뿐이고 패드가 없다', () => {
    const spec = buildDefaultSpec(CONTROLLER_KIND.ONE_TOUCH, 2);
    expect(spec.layout).toBe('one-touch');
    expect(spec.players.max).toBe(2);
    expect(spec.pad).toBeNull();
    expect(spec.buttons).toEqual([{ id: 'main', label: '터치', key: SPECIAL_KEY.SPACE }]);
  });

  test('tilt 는 기울기 옵션을 가지고 START 버튼 하나를 가진다', () => {
    const spec = buildDefaultSpec(CONTROLLER_KIND.TILT, 4);
    expect(spec.tilt).toEqual({ mode: 'wheel', rangeDeg: 40, deadzoneDeg: 3 });
    expect(spec.buttons.map((b) => b.key)).toEqual(['Enter']);
  });

  test('인원은 1~4 안으로 맞춘다', () => {
    expect(buildDefaultSpec(CONTROLLER_KIND.STICK, 9).players.max).toBe(PLAYER_LIMIT.MAX);
    expect(buildDefaultSpec(CONTROLLER_KIND.STICK, 0).players.max).toBe(PLAYER_LIMIT.MIN);
  });
});

describe('validateControllerSpec', () => {
  test('모양별 기본 명세는 모두 통과한다', () => {
    for (const kind of Object.values(CONTROLLER_KIND)) {
      const result = validateControllerSpec(buildDefaultSpec(kind, 4));
      expect(result.ok).toBe(true);
    }
  });

  test('객체가 아니면 거절한다', () => {
    expect(validateControllerSpec(null).ok).toBe(false);
    expect(validateControllerSpec('stick').ok).toBe(false);
  });

  test('모르는 모양은 거절하고 layout 오류를 알려 준다', () => {
    const spec = { ...buildDefaultSpec('stick', 4), layout: 'wheel' };
    const result = validateControllerSpec(spec);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors).toContain('layout: 알 수 없는 컨트롤러 모양이에요.');
  });

  test('인원이 1~4 밖이거나 min 이 max 보다 크면 거절한다', () => {
    const base = buildDefaultSpec('stick', 4);
    expect(validateControllerSpec({ ...base, players: { min: 0, max: 4 } }).ok).toBe(false);
    expect(validateControllerSpec({ ...base, players: { min: 1, max: 5 } }).ok).toBe(false);
    expect(validateControllerSpec({ ...base, players: { min: 3, max: 2 } }).ok).toBe(false);
    expect(validateControllerSpec({ ...base, players: { min: 1, max: 1 } }).ok).toBe(true);
  });

  test('허용 밖 키를 쓰는 버튼은 거절한다', () => {
    const base = buildDefaultSpec('stick', 4);
    const bad = { ...base, buttons: [{ id: 'a', label: 'A', key: 'F5' }] };
    const result = validateControllerSpec(bad);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors).toContain('buttons[0].key: 허용하지 않는 키예요.');
  });

  test('버튼 id 가 겹치면 거절한다', () => {
    const base = buildDefaultSpec('stick', 4);
    const dup = { ...base, buttons: [{ id: 'a', label: 'A', key: 'z' }, { id: 'a', label: 'B', key: 'x' }] };
    expect(validateControllerSpec(dup).ok).toBe(false);
  });

  test('stick 은 pad 가, tilt 는 tilt 옵션이, one-touch·custom 은 버튼이 꼭 있어야 한다', () => {
    expect(validateControllerSpec({ ...buildDefaultSpec('stick', 4), pad: null }).ok).toBe(false);
    expect(validateControllerSpec({ ...buildDefaultSpec('tilt', 4), tilt: null }).ok).toBe(false);
    expect(validateControllerSpec({ ...buildDefaultSpec('one-touch', 4), buttons: [] }).ok).toBe(false);
    expect(validateControllerSpec({ ...buildDefaultSpec('custom', 4), buttons: [] }).ok).toBe(false);
  });

  test('버튼은 최대 8개까지 허용한다(경계)', () => {
    const base = buildDefaultSpec('custom', 4);
    const make = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `b${i}`, label: `B${i}`, key: 'z' }));
    expect(validateControllerSpec({ ...base, buttons: make(8) }).ok).toBe(true);
    expect(validateControllerSpec({ ...base, buttons: make(9) }).ok).toBe(false);
  });
});
