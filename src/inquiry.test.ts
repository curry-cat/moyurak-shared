import { describe, expect, test } from 'bun:test';
import { EMAIL_PATTERN } from './constants';

describe('EMAIL_PATTERN', () => {
  test.each(['hong@example.com', 'a.b+c@sub.example.co.kr', 'x@y.z'])('%s 은 통과', (email) => {
    expect(EMAIL_PATTERN.test(email)).toBe(true);
  });
  test.each(['', 'hong', 'hong@', '@example.com', 'hong@example', 'hong example@a.com', 'a@b .com'])('"%s" 은 거절', (email) => {
    expect(EMAIL_PATTERN.test(email)).toBe(false);
  });
});
