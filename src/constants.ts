/**
 * 모든 앱(middleware · front · admin · engine)이 같이 쓰는 상수.
 * 문자열·숫자를 코드에 직접 쓰지 않고 여기서 가져다 쓴다.
 * 값 목록은 `as const` 객체로 두고, 타입은 그 값에서 뽑는다(값과 타입이 어긋나지 않는다).
 */

/** 객체의 값들을 유니온 타입으로 만든다. */
export type ValueOf<T> = T[keyof T];

/** 객체의 값을 배열로 꺼낸다(CHECK 제약·셀렉트 목록에 쓴다). */
export const valuesOf = <T extends Record<string, string>>(obj: T): ValueOf<T>[] =>
  Object.values(obj) as ValueOf<T>[];

// ─────────────────────────────────────────────────────────────
// 게임
// ─────────────────────────────────────────────────────────────

/** 게임 공개 상태 (game_info.game_status) */
export const GAME_STATUS = {
  DRAFT: 'draft', // 작성 중
  PENDING: 'pending', // 검수 대기(사용자 업로드, 나중)
  PUBLISHED: 'published', // 공개
  HIDDEN: 'hidden', // 서비스 정지·비공개
} as const;
export type GameStatus = ValueOf<typeof GAME_STATUS>;

/** 올린 게임 버전 상태 (game_version_info.version_status) */
export const VERSION_STATUS = {
  UPLOADED: 'uploaded',
  ANALYZED: 'analyzed', // 입력 분석을 붙인 뒤에 쓴다
  CONFIRMED: 'confirmed',
  ACTIVE: 'active',
  RETIRED: 'retired',
  REJECTED: 'rejected',
} as const;
export type VersionStatus = ValueOf<typeof VERSION_STATUS>;

/** 게임 패키지 종류 (game_version_info.package_type) */
export const PACKAGE_TYPE = {
  WEB: 'web',
  ENGINE: 'engine', // 먼 미래
} as const;
export type PackageType = ValueOf<typeof PACKAGE_TYPE>;

/** 폰 컨트롤러 모양 */
export const CONTROLLER_KIND = {
  STICK: 'stick',
  ONE_TOUCH: 'one-touch',
  TILT: 'tilt',
  CUSTOM: 'custom',
} as const;
export type ControllerKind = ValueOf<typeof CONTROLLER_KIND>;

/** 파일 종류 (file_info.file_type). 이 값이 target_idx 가 가리키는 표를 정한다. */
export const FILE_TYPE = {
  GAME_THUMB: 'game_thumb',
  GAME_SHOT: 'game_shot',
  GAME_BANNER: 'game_banner',
  VERSION_ZIP: 'version_zip',
  ACCOUNT_THUMB: 'account_thumb',
} as const;
export type FileType = ValueOf<typeof FILE_TYPE>;

/** 관리자 화면에서 올릴 수 있는 이미지 종류 */
export const IMAGE_FILE_TYPES: readonly FileType[] = [
  FILE_TYPE.GAME_THUMB,
  FILE_TYPE.GAME_SHOT,
  FILE_TYPE.GAME_BANNER,
];

/** 대상당 하나만 허용하는 파일 종류 */
export const SINGLE_FILE_TYPES: readonly FileType[] = [FILE_TYPE.GAME_THUMB, FILE_TYPE.ACCOUNT_THUMB];

// ─────────────────────────────────────────────────────────────
// 계정·접속
// ─────────────────────────────────────────────────────────────

export const ACCOUNT_ROLE = { ADMIN: 'admin', CREATOR: 'creator' } as const;
export type AccountRole = ValueOf<typeof ACCOUNT_ROLE>;

export const ACCOUNT_STATUS = { ACTIVE: 'active', DISABLED: 'disabled' } as const;
export type AccountStatus = ValueOf<typeof ACCOUNT_STATUS>;

/** 접속(키오스크 화면 1개의 연결) 상태 (play_session_info.session_status) */
export const SESSION_STATUS = { OPEN: 'open', PLAYING: 'playing', CLOSED: 'closed' } as const;
export type SessionStatus = ValueOf<typeof SESSION_STATUS>;

/** 접속 방식 (play_session_info.transport). 나중에 허브·블루투스가 추가된다. */
export const TRANSPORT = { WS: 'ws' } as const;
export type Transport = ValueOf<typeof TRANSPORT>;

// ─────────────────────────────────────────────────────────────
// 접속 코드·짧은 주소
// ─────────────────────────────────────────────────────────────

/** 인원 */
export const PLAYER_LIMIT = { MIN: 1, MAX: 4 } as const;

/** 폰이 QR 로 들어오는 접속 코드. 헷갈리는 글자(0 O 1 I L)를 뺀다. */
export const PAIR_CODE = {
  LENGTH: 6,
  ALPHABET: 'ABCDEFGHJKMNPQRSTUVWXYZ23456789',
} as const;

/** `/play/:shortUrl` 에 쓰는 게임별 고정 코드. 헷갈리는 글자를 뺀 소문자·숫자. */
export const SHORT_URL = {
  LENGTH: 7,
  ALPHABET: 'abcdefghjkmnpqrstuvwxyz23456789',
} as const;

// ─────────────────────────────────────────────────────────────
// 입력 규약
// ─────────────────────────────────────────────────────────────

/** 폰이 보낼 수 있는 특수 키 */
export const SPECIAL_KEY = {
  UP: 'ArrowUp',
  DOWN: 'ArrowDown',
  LEFT: 'ArrowLeft',
  RIGHT: 'ArrowRight',
  ENTER: 'Enter',
  SPACE: ' ',
} as const;

/** 영문 한 글자 키(A~Z, a~z) */
export const LETTER_KEY_PATTERN = /^[a-zA-Z]$/;

/** 컨트롤러 입력 메시지에 허용되는 키인지 */
export const isAllowedKey = (key: unknown): key is string =>
  typeof key === 'string' &&
  ((Object.values(SPECIAL_KEY) as string[]).includes(key) || LETTER_KEY_PATTERN.test(key));

/** 기울기 값 범위 */
export const AXIS_RANGE = { MIN: -1, MAX: 1 } as const;

/** 메시지·연결 제한 */
export const RELAY_LIMIT = {
  MESSAGE_MAX_BYTES: 256,
  AXIS_PER_SECOND: 30,
  HELLO_TIMEOUT_MS: 3_000,
  PING_INTERVAL_MS: 2_000,
  DEAD_AFTER_MS: 7_000,
  SWEEP_INTERVAL_MS: 1_000,
  ROOM_IDLE_MS: 30 * 60 * 1000,
  /** 접속을 만든 뒤 호스트 화면이 WebSocket 으로 붙기까지 기다리는 시간 */
  HOST_CONNECT_GRACE_MS: 60_000,
  /** 컨트롤러 모양 이름 길이 상한 */
  LAYOUT_NAME_MAX: 30,
  SESSION_TTL_MS: 6 * 60 * 60 * 1000,
} as const;

/** 컨트롤러 버튼 개수 상한 */
export const BUTTON_LIMIT = 8;

/** 컨트롤러 기울기 옵션 기본값 (spec_json 의 tilt) */
export const TILT_DEFAULT = { MODE: 'wheel', RANGE_DEG: 40, DEADZONE_DEG: 3 } as const;

// ─────────────────────────────────────────────────────────────
// 게임 파일(zip) 업로드 제한
// ─────────────────────────────────────────────────────────────

const MB = 1024 * 1024;

export const UPLOAD_LIMIT = {
  ZIP_BYTES: 50 * MB,
  UNZIPPED_BYTES: 200 * MB,
  FILE_COUNT: 2_000,
  FILE_BYTES: 20 * MB,
  PATH_DEPTH: 12,
  /** 압축률 상한(풀린 크기 ÷ 압축 크기). 넘으면 압축 폭탄으로 본다. */
  MAX_RATIO: 200,
  IMAGE_BYTES: 5 * MB,
} as const;

/** 게임 패키지에 넣을 수 있는 파일 확장자 */
export const ALLOWED_GAME_EXTENSIONS = [
  'html', 'js', 'mjs', 'css', 'json', 'txt', 'md', 'wasm',
  'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'ico',
  'mp3', 'ogg', 'wav', 'm4a',
  'woff', 'woff2', 'ttf', 'otf',
] as const;

/** 이미지로 받을 수 있는 확장자 (썸네일·스크린샷·배너) */
export const ALLOWED_IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp', 'gif'] as const;

/** 게임 패키지의 시작 파일 이름 */
export const GAME_ENTRY_FILE = 'index.html';

/** zip 안에서 우리가 읽는 설명 파일 이름 */
export const GAME_MANIFEST_FILE = 'manifest.json';

/** 업로드 가능한 파일 확장자(zip 또는 단일 html) */
export const UPLOAD_EXTENSION = { ZIP: 'zip', HTML: 'html' } as const;

// ─────────────────────────────────────────────────────────────
// 화면·목록
// ─────────────────────────────────────────────────────────────

export const LIST_SORT = { FEATURED: 'featured', LATEST: 'latest' } as const;
export type ListSort = ValueOf<typeof LIST_SORT>;

export const PAGE_LIMIT = { DEFAULT: 20, MAX: 50 } as const;

/** 관리자 요청에 붙이는 CSRF 방어용 헤더 */
export const ADMIN_HEADER = { NAME: 'X-Moyurak-Admin', VALUE: '1' } as const;

/** 호스트 토큰 헤더 접두어 (`Authorization: Host <token>`) */
export const HOST_AUTH_SCHEME = 'Host';

// ─────────────────────────────────────────────────────────────
// 속도 제한·관리자 세션
// ─────────────────────────────────────────────────────────────

/** IP 당 속도 제한 (초안: 실제 행사 규모로 측정하지 않았다) */
export const RATE_LIMIT = {
  PUBLIC_READ: { LIMIT: 120, WINDOW_MS: 60_000 },
  SESSION_CREATE: { LIMIT: 10, WINDOW_MS: 60_000 },
  PAIR_JOIN: { LIMIT: 30, WINDOW_MS: 60_000 },
  LOGIN: { LIMIT: 5, WINDOW_MS: 60_000 },
  INQUIRY_CREATE: { LIMIT: 5, WINDOW_MS: 10 * 60_000 },
} as const;

/** 관리자 로그인 유지 시간과 쿠키 이름 */
export const ADMIN_SESSION_MS = 12 * 60 * 60 * 1000;
export const ADMIN_COOKIE_NAME = 'moyurak_admin';

/** 문자열 입력 길이 상한 */
export const TEXT_LIMIT = {
  TITLE: 80,
  SUMMARY: 200,
  DESCRIPTION: 5_000,
  SLUG: 30,
  CATEGORY_NAME: 30,
  USER_ID: 40,
  PASSWORD: 200,
} as const;

/** 제휴·행사 문의 */
export const INQUIRY_TYPE = { EVENT: 'event', PARTNER: 'partner', OTHER: 'other' } as const;
export type InquiryType = ValueOf<typeof INQUIRY_TYPE>;

/** 자동 심사 진행 상태 (game_review_info.review_status) */
export const REVIEW_STATUS = {
  QUEUED: 'queued', // 접수돼서 기다리는 중
  RUNNING: 'running', // 검사 중
  PASSED: 'passed', // 차단 항목 없음
  FAILED: 'failed', // 차단 항목이 하나라도 걸림(최고관리자에게 알림)
  ERROR: 'error', // 검사 자체가 실패함(파일을 못 읽는 등)
} as const;
export type ReviewStatus = ValueOf<typeof REVIEW_STATUS>;

/** 심사 항목의 무게: 차단은 불량 판정, 경고는 승인 화면에 표시만 한다 */
export const REVIEW_CHECK_LEVEL = { BLOCK: 'block', WARN: 'warn' } as const;
export type ReviewCheckLevel = ValueOf<typeof REVIEW_CHECK_LEVEL>;

/** 심사 항목 코드 */
export const REVIEW_CHECK_CODE = {
  ENTRY_FILE: 'ENTRY_FILE', // 시작 파일(index.html)이 있다
  EXTERNAL_REQUEST: 'EXTERNAL_REQUEST', // 외부 주소를 불러오지 않는다
  NAVIGATION_ESCAPE: 'NAVIGATION_ESCAPE', // 상위 창 이동·팝업을 시도하지 않는다
  MEDIA_API: 'MEDIA_API', // 마이크·카메라를 쓰는 코드가 없다(있으면 경고)
  MINER_PATTERN: 'MINER_PATTERN', // 채굴 코드로 보이는 패턴이 없다(있으면 경고)
  DUPLICATE_PACKAGE: 'DUPLICATE_PACKAGE', // 이미 등록된 다른 게임과 같은 파일이 아니다(같으면 경고)
} as const;
export type ReviewCheckCode = ValueOf<typeof REVIEW_CHECK_CODE>;

/** 알림 종류 (notice_info.notice_type) */
export const NOTICE_TYPE = { REVIEW_FAILED: 'review_failed', REVIEW_ERROR: 'review_error' } as const;
export type NoticeType = ValueOf<typeof NOTICE_TYPE>;

/** 심사 사유·알림 글자 수 */
export const REVIEW_TEXT_MAX = 500;

export const INQUIRY_STATUS = { NEW: 'new', DOING: 'doing', DONE: 'done' } as const;
export type InquiryStatus = ValueOf<typeof INQUIRY_STATUS>;

export const INQUIRY_LIMIT = {
  NAME_MAX: 50,
  EMAIL_MAX: 200,
  ORG_MAX: 100,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 1_000,
  MEMO_MAX: 1_000,
} as const;

/** 이메일 모양 검사(느슨하게: 공백 없는 `글자@글자.글자`). 실제 배달 여부는 확인하지 않는다. */
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** 주소·필터용 영문 이름 규칙 */
export const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// ─────────────────────────────────────────────────────────────
// 주소 조각
// ─────────────────────────────────────────────────────────────

/** 저장소 폴더 이름이자 게임 서버 주소의 첫 마디 (`/games/...`, `/files/...`) */
export const STORAGE_DIR = { GAMES: 'games', FILES: 'files', UPLOADS: 'uploads' } as const;

/** www 화면 주소 */
export const FRONT_PATH = {
  play: (shortUrl: string) => `/play/${shortUrl}`,
  ctr: (pairCode: string) => `/ctr/${pairCode}`,
  game: (gameIdx: string) => `/games/${gameIdx}`,
} as const;
