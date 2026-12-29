import type {
  ControllerKind,
  FileType,
  GameStatus,
  InquiryStatus,
  InquiryType,
  ListSort,
  NoticeType,
  PackageType,
  ReviewCheckCode,
  ReviewCheckLevel,
  ReviewStatus,
  SessionStatus,
  VersionStatus,
} from './constants';
import type { ControllerSpec } from './controller-spec';
import type { ErrorCode } from './errors';

/**
 * REST 주소와 응답 모양. 서버와 화면이 같은 정의를 쓴다.
 * 필드 이름은 camelCase 이고 DB 컬럼명과 별개다(docs/api.md).
 */

export const API_PATH = {
  HOME: '/v1/home',
  CATEGORIES: '/v1/categories',
  GAMES: '/v1/games',
  game: (gameIdx: string) => `/v1/games/${gameIdx}`,
  SESSIONS: '/v1/sessions',
  session: (sessionIdx: string) => `/v1/sessions/${sessionIdx}`,
  sessionClose: (sessionIdx: string) => `/v1/sessions/${sessionIdx}/close`,
  pair: (pairCode: string) => `/v1/pairs/${pairCode}`,
  SITE: '/v1/site',
  INQUIRIES: '/v1/inquiries',
  WS: '/v1/ws',

  ADMIN_LOGIN: '/v1/admin/auth/login',
  ADMIN_LOGOUT: '/v1/admin/auth/logout',
  ADMIN_ME: '/v1/admin/auth/me',
  ADMIN_GAMES: '/v1/admin/games',
  adminGame: (gameIdx: string) => `/v1/admin/games/${gameIdx}`,
  adminGamePublish: (gameIdx: string) => `/v1/admin/games/${gameIdx}/publish`,
  adminGameUnpublish: (gameIdx: string) => `/v1/admin/games/${gameIdx}/unpublish`,
  adminGameFiles: (gameIdx: string) => `/v1/admin/games/${gameIdx}/files`,
  adminFile: (fileIdx: string) => `/v1/admin/files/${fileIdx}`,
  ADMIN_UPLOADS: '/v1/admin/uploads',
  adminVersion: (versionIdx: string) => `/v1/admin/versions/${versionIdx}`,
  adminVersionConfirm: (versionIdx: string) => `/v1/admin/versions/${versionIdx}/confirm`,
  adminVersionActivate: (versionIdx: string) => `/v1/admin/versions/${versionIdx}/activate`,
  adminVersionReject: (versionIdx: string) => `/v1/admin/versions/${versionIdx}/reject`,
  adminVersionApprove: (versionIdx: string) => `/v1/admin/versions/${versionIdx}/approve`,
  ADMIN_REVIEWS: '/v1/admin/reviews',
  ADMIN_REVIEW_RUN: '/v1/admin/reviews/run',
  ADMIN_NOTICES: '/v1/admin/notices',
  adminNoticeRead: (noticeIdx: string) => `/v1/admin/notices/${noticeIdx}/read`,
  ADMIN_CATEGORIES: '/v1/admin/categories',
  adminCategory: (categoryIdx: string) => `/v1/admin/categories/${categoryIdx}`,
  ADMIN_INQUIRIES: '/v1/admin/inquiries',
  adminInquiry: (inquiryIdx: string) => `/v1/admin/inquiries/${inquiryIdx}`,
  ADMIN_SITE: '/v1/admin/site',
  ADMIN_SESSIONS: '/v1/admin/sessions',
  adminSession: (sessionIdx: string) => `/v1/admin/sessions/${sessionIdx}`,
} as const;

/** 쿼리 문자열 이름 */
export const QUERY_KEY = {
  CATEGORY: 'category',
  KEYWORD: 'q',
  PLAYERS: 'players',
  CONTROLLER: 'controller',
  SORT: 'sort',
  LIMIT: 'limit',
  CURSOR: 'cursor',
  STATUS: 'status',
} as const;

// ── 공통 ────────────────────────────────────────────────

export interface ListResponse<T> {
  items: T[];
  nextCursor: string | null;
}

export interface CategoryItem {
  categoryIdx: string;
  slug: string;
  name: string;
  desc: string | null;
  sort: number;
  isActive: boolean;
}

export interface CategoryBrief {
  slug: string;
  name: string;
}

// ── 공개 ────────────────────────────────────────────────

/** 목록 카드 */
export interface GameCard {
  gameIdx: string;
  shortUrl: string;
  title: string;
  summary: string | null;
  categories: CategoryBrief[];
  players: { min: number; max: number };
  controllerKind: ControllerKind | null;
  thumbnailUrl: string | null;
  featured: boolean;
}

/** 상세 */
export interface GameDetail extends GameCard {
  description: string | null;
  screenshots: string[];
  controllerSpec: ControllerSpec | null;
  playUrl: string;
}

/** 제휴·행사 문의 (공개 접수) */
export interface InquiryRequest {
  name: string;
  email: string;
  org: string;
  type: InquiryType;
  message: string;
}
export interface InquiryCreated {
  inquiryIdx: string;
}

/** 관리자가 보는 문의 */
export interface AdminInquiry extends InquiryRequest {
  inquiryIdx: string;
  status: InquiryStatus;
  memo: string | null;
  createdAt: string;
}
export interface PatchInquiryRequest {
  status?: InquiryStatus;
  memo?: string;
}

/** 공개: 홈 상단에 띄울 게임(없으면 null) */
export interface SiteResponse {
  hero: GameCard | null;
}

/** 관리자: 사이트 설정. 저장은 통째로 바꾼다(PUT) */
export interface AdminSite {
  heroGameIdx: string | null;
}

export interface HomeResponse {
  featured: GameCard[];
  latest: GameCard[];
  categories: CategoryItem[];
}

export interface GameListQuery {
  category?: string;
  q?: string;
  players?: number;
  controller?: ControllerKind;
  sort?: ListSort;
  limit?: number;
  cursor?: string;
}

/** 접속 만들기 요청·응답 */
export interface CreateSessionRequest {
  gameShortUrl: string;
}
export interface CreateSessionResponse {
  sessionIdx: string;
  pairCode: string;
  hostToken: string;
  wsUrl: string;
  joinUrl: string;
  game: { title: string; entryUrl: string; sandbox: string };
  controllerSpec: ControllerSpec;
  maxPlayers: number;
  expiresAt: string;
}

/** 폰이 읽는 접속 정보 */
export interface PairInfo {
  pairCode: string;
  status: SessionStatus;
  locked: boolean;
  slotsTaken: number;
  maxPlayers: number;
  game: { title: string };
  controllerSpec: ControllerSpec;
  wsUrl: string;
}

// ── 관리자 ──────────────────────────────────────────────

export interface AdminMe {
  accountIdx: string;
  userId: string;
  role: string;
}

export interface LoginRequest {
  userId: string;
  password: string;
}

export interface AdminGameRow {
  gameIdx: string;
  shortUrl: string;
  title: string;
  status: GameStatus;
  categories: CategoryBrief[];
  activeVersionNo: number | null;
  thumbnailUrl: string | null;
  regDt: string;
}

export interface AdminFile {
  fileIdx: string;
  fileType: FileType;
  fileName: string;
  url: string;
  sort: number;
}

/** 자동 심사 항목 하나 */
export interface ReviewCheck {
  code: ReviewCheckCode;
  level: ReviewCheckLevel;
  ok: boolean;
  /** 사람이 읽는 설명(걸렸으면 어디서 무엇이 걸렸는지) */
  message: string;
}

/** 버전의 자동 심사 결과와 승인 여부 */
export interface AdminReview {
  status: ReviewStatus;
  checks: ReviewCheck[];
  /** 올린 zip 의 SHA-256 */
  fileHash: string | null;
  /** 같은 파일을 가진 다른 게임(있으면) */
  duplicateGameIdx: string | null;
  checkedAt: string | null;
  /** 최고관리자가 승인한 시각. null 이면 아직 승인 전 */
  approvedAt: string | null;
}

/** 심사 대기·결과 목록의 한 줄 */
export interface AdminReviewRow {
  versionIdx: string;
  gameIdx: string;
  gameTitle: string;
  versionNo: number;
  review: AdminReview;
  regDt: string;
}

/** 심사 실행 결과: 이번에 처리한 건수 */
export interface ReviewRunResult {
  processed: number;
}

export interface NoticeItem {
  noticeIdx: string;
  type: NoticeType;
  title: string;
  body: string;
  /** 알림이 가리키는 대상(버전 idx 등) */
  refIdx: string | null;
  createdAt: string;
  readAt: string | null;
}

export interface AdminVersion {
  versionIdx: string;
  gameIdx: string;
  versionNo: number;
  status: VersionStatus;
  packageType: PackageType;
  controllerSpec: ControllerSpec | null;
  rejectNote: string | null;
  /** 자동 심사·승인 상태. 접수(confirm) 전에는 null */
  review: AdminReview | null;
  regDt: string;
  previewUrl: string;
}

export interface AdminGameDetail {
  gameIdx: string;
  shortUrl: string;
  title: string;
  summary: string | null;
  description: string | null;
  status: GameStatus;
  featured: boolean;
  categoryIdxList: string[];
  versions: AdminVersion[];
  files: AdminFile[];
  playUrl: string;
}

export interface UploadResponse {
  gameIdx: string;
  versionIdx: string;
  status: VersionStatus;
  suggestedSpec: ControllerSpec;
  entryUrl: string;
}

export interface ConfirmVersionRequest {
  controllerSpec: ControllerSpec;
  title: string;
  summary: string;
  description: string;
  categoryIdxList: string[];
}

export interface PatchGameRequest {
  title?: string;
  summary?: string;
  description?: string;
  categoryIdxList?: string[];
  featured?: boolean;
}

export interface CategoryWriteRequest {
  slug: string;
  name: string;
  desc?: string;
  sort?: number;
  isActive?: boolean;
}

export interface AdminSessionRow {
  sessionIdx: string;
  pairCode: string;
  gameTitle: string;
  status: SessionStatus;
  playerCount: number;
  startedAt: string | null;
  regDt: string;
}

/** 업로드 검증 위반 하나 */
export interface UploadViolation {
  code: ErrorCode;
  path?: string;
}
