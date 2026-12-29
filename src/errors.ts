import type { ValueOf } from './constants';

/**
 * API 오류 코드. 화면은 `code` 로 분기하고, 서버는 `status` 로 응답한다.
 * 새 오류를 만들 때는 여기에만 추가한다.
 */
export const ERROR_CODE = {
  // 공통
  INVALID_PARAMETER: 'INVALID_PARAMETER',
  RATE_LIMITED: 'RATE_LIMITED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  // 인증
  UNAUTHORIZED: 'UNAUTHORIZED',
  LOGIN_FAILED: 'LOGIN_FAILED',
  FORBIDDEN: 'FORBIDDEN',
  // 게임·접속
  GAME_NOT_FOUND: 'GAME_NOT_FOUND',
  GAME_NOT_PLAYABLE: 'GAME_NOT_PLAYABLE',
  GAME_NOT_PUBLISHABLE: 'GAME_NOT_PUBLISHABLE',
  VERSION_NOT_FOUND: 'VERSION_NOT_FOUND',
  VERSION_BAD_STATE: 'VERSION_BAD_STATE',
  VERSION_NOT_APPROVED: 'VERSION_NOT_APPROVED',
  REVIEW_NOT_READY: 'REVIEW_NOT_READY',
  NOTICE_NOT_FOUND: 'NOTICE_NOT_FOUND',
  SESSION_NOT_FOUND: 'SESSION_NOT_FOUND',
  PAIR_NOT_FOUND: 'PAIR_NOT_FOUND',
  PAIR_LOCKED: 'PAIR_LOCKED',
  PAIR_FULL: 'PAIR_FULL',
  CATEGORY_NOT_FOUND: 'CATEGORY_NOT_FOUND',
  CATEGORY_DUPLICATED: 'CATEGORY_DUPLICATED',
  FILE_NOT_FOUND: 'FILE_NOT_FOUND',
  INQUIRY_NOT_FOUND: 'INQUIRY_NOT_FOUND',
  // 업로드 검증 (api.md "업로드 검증 오류")
  ZIP_TOO_LARGE: 'ZIP_TOO_LARGE',
  UNZIPPED_TOO_LARGE: 'UNZIPPED_TOO_LARGE',
  TOO_MANY_FILES: 'TOO_MANY_FILES',
  FILE_TOO_LARGE: 'FILE_TOO_LARGE',
  PATH_TRAVERSAL: 'PATH_TRAVERSAL',
  ABSOLUTE_PATH: 'ABSOLUTE_PATH',
  SYMLINK_NOT_ALLOWED: 'SYMLINK_NOT_ALLOWED',
  NESTED_ARCHIVE: 'NESTED_ARCHIVE',
  FILE_TYPE_NOT_ALLOWED: 'FILE_TYPE_NOT_ALLOWED',
  NO_ENTRY_HTML: 'NO_ENTRY_HTML',
  BAD_MANIFEST: 'BAD_MANIFEST',
  ZIP_BOMB_SUSPECTED: 'ZIP_BOMB_SUSPECTED',
  PATH_TOO_DEEP: 'PATH_TOO_DEEP',
  UPLOAD_FILE_MISSING: 'UPLOAD_FILE_MISSING',
  BAD_CONTROLLER_SPEC: 'BAD_CONTROLLER_SPEC',
} as const;
export type ErrorCode = ValueOf<typeof ERROR_CODE>;

/** HTTP 상태 코드 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  LOCKED: 423,
  TOO_MANY_REQUESTS: 429,
  SERVER_ERROR: 500,
} as const;

/** 오류 코드별 응답 상태와 사람이 읽는 설명 */
export const ERROR_DEFINITION: Record<ErrorCode, { status: number; message: string }> = {
  INVALID_PARAMETER: { status: HTTP_STATUS.BAD_REQUEST, message: '요청 값이 올바르지 않아요.' },
  RATE_LIMITED: { status: HTTP_STATUS.TOO_MANY_REQUESTS, message: '요청이 너무 많아요. 잠시 뒤에 다시 해 주세요.' },
  INTERNAL_ERROR: { status: HTTP_STATUS.SERVER_ERROR, message: '서버에 문제가 생겼어요.' },
  NOT_FOUND: { status: HTTP_STATUS.NOT_FOUND, message: '찾을 수 없어요.' },
  UNAUTHORIZED: { status: HTTP_STATUS.UNAUTHORIZED, message: '로그인이 필요해요.' },
  LOGIN_FAILED: { status: HTTP_STATUS.UNAUTHORIZED, message: '아이디 또는 비밀번호가 맞지 않아요.' },
  FORBIDDEN: { status: HTTP_STATUS.FORBIDDEN, message: '권한이 없어요.' },
  GAME_NOT_FOUND: { status: HTTP_STATUS.NOT_FOUND, message: '게임을 찾을 수 없어요.' },
  GAME_NOT_PLAYABLE: { status: HTTP_STATUS.CONFLICT, message: '지금은 플레이할 수 없는 게임이에요.' },
  GAME_NOT_PUBLISHABLE: { status: HTTP_STATUS.CONFLICT, message: '서비스 중인 버전이 있어야 공개할 수 있어요.' },
  VERSION_NOT_FOUND: { status: HTTP_STATUS.NOT_FOUND, message: '게임 버전을 찾을 수 없어요.' },
  VERSION_BAD_STATE: { status: HTTP_STATUS.CONFLICT, message: '이 상태에서는 할 수 없는 작업이에요.' },
  VERSION_NOT_APPROVED: { status: HTTP_STATUS.CONFLICT, message: '승인된 버전만 서비스에 올릴 수 있어요.' },
  REVIEW_NOT_READY: { status: HTTP_STATUS.CONFLICT, message: '자동 심사가 끝난 뒤에 승인할 수 있어요.' },
  NOTICE_NOT_FOUND: { status: HTTP_STATUS.NOT_FOUND, message: '알림을 찾을 수 없어요.' },
  SESSION_NOT_FOUND: { status: HTTP_STATUS.NOT_FOUND, message: '접속 정보를 찾을 수 없어요.' },
  PAIR_NOT_FOUND: { status: HTTP_STATUS.NOT_FOUND, message: '접속 코드가 없거나 이미 끝났어요.' },
  PAIR_LOCKED: { status: HTTP_STATUS.LOCKED, message: '잠겨 있어서 들어갈 수 없어요.' },
  PAIR_FULL: { status: HTTP_STATUS.CONFLICT, message: '자리가 모두 찼어요.' },
  CATEGORY_NOT_FOUND: { status: HTTP_STATUS.NOT_FOUND, message: '카테고리를 찾을 수 없어요.' },
  CATEGORY_DUPLICATED: { status: HTTP_STATUS.CONFLICT, message: '같은 주소 이름의 카테고리가 이미 있어요.' },
  FILE_NOT_FOUND: { status: HTTP_STATUS.NOT_FOUND, message: '파일을 찾을 수 없어요.' },
  INQUIRY_NOT_FOUND: { status: HTTP_STATUS.NOT_FOUND, message: '문의를 찾을 수 없어요.' },
  ZIP_TOO_LARGE: { status: HTTP_STATUS.UNPROCESSABLE, message: '올린 파일이 너무 커요.' },
  UNZIPPED_TOO_LARGE: { status: HTTP_STATUS.UNPROCESSABLE, message: '압축을 풀면 너무 커요.' },
  TOO_MANY_FILES: { status: HTTP_STATUS.UNPROCESSABLE, message: '파일이 너무 많아요.' },
  FILE_TOO_LARGE: { status: HTTP_STATUS.UNPROCESSABLE, message: '파일 하나가 너무 커요.' },
  PATH_TRAVERSAL: { status: HTTP_STATUS.UNPROCESSABLE, message: '폴더 밖을 가리키는 경로(../)가 들어 있어요.' },
  ABSOLUTE_PATH: { status: HTTP_STATUS.UNPROCESSABLE, message: '절대 경로가 들어 있어요.' },
  SYMLINK_NOT_ALLOWED: { status: HTTP_STATUS.UNPROCESSABLE, message: '바로가기(심볼릭 링크)는 넣을 수 없어요.' },
  NESTED_ARCHIVE: { status: HTTP_STATUS.UNPROCESSABLE, message: '압축 파일 안에 압축 파일을 넣을 수 없어요.' },
  FILE_TYPE_NOT_ALLOWED: { status: HTTP_STATUS.UNPROCESSABLE, message: '허용하지 않는 파일 종류가 들어 있어요.' },
  NO_ENTRY_HTML: { status: HTTP_STATUS.UNPROCESSABLE, message: '시작 파일(index.html)이 없어요.' },
  BAD_MANIFEST: { status: HTTP_STATUS.UNPROCESSABLE, message: 'manifest.json 내용이 올바르지 않아요.' },
  ZIP_BOMB_SUSPECTED: { status: HTTP_STATUS.UNPROCESSABLE, message: '압축 폭탄이 의심돼요.' },
  PATH_TOO_DEEP: { status: HTTP_STATUS.UNPROCESSABLE, message: '폴더가 너무 깊어요.' },
  UPLOAD_FILE_MISSING: { status: HTTP_STATUS.BAD_REQUEST, message: '올릴 파일이 없어요.' },
  BAD_CONTROLLER_SPEC: { status: HTTP_STATUS.UNPROCESSABLE, message: '컨트롤러 설정이 올바르지 않아요.' },
};

/** API 오류 본문 */
export interface ApiErrorBody {
  error: { code: ErrorCode; message: string; details?: Record<string, unknown> };
}
