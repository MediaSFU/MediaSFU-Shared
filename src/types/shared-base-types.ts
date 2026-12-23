import { Socket } from 'socket.io-client';
import type { Consumer, DtlsParameters, IceCandidate, IceParameters, ProducerCodecOptions, RtpCapabilities } from 'mediasoup-client/types';
import type { RtpEncodingParameters } from 'mediasoup-client/types';

export interface Participant {
  id?: string;
  audioID: string;
  videoID: string;
  ScreenID?: string;
  ScreenOn?: boolean;
  /** The participant's screen-audio producer id while they share screen audio ("" or absent otherwise). */
  ScreenAudioID?: string;
  islevel?: string;
  isAdmin?: boolean;
  isHost?: boolean;
  name: string;
  /** Readable name for labels (up to 80 characters); `name` stays the member identity. */
  displayName?: string;
  muted?: boolean;
  isBanned?: boolean;
  isSuspended?: boolean;
  useBoard?: boolean;
  breakRoom?: number | null;
  [key: string]: any;
}

export interface Stream {
  producerId: string;
  muted?: boolean;
  stream?: MediaStream;
  socket_?: Socket;
  name?: string;
  [key: string]: any;
}

export interface Request {
  id: string;
  icon: string;
  name?: string;
  username?: string;
  [key: string]: any;
}

export interface RequestResponse {
  id: string;
  icon?: string;
  name?: string;
  username?: string;
  action?: string;
  type?: string;
  [key: string]: any;
}

export interface Transport {
  producerId: string;
  consumer: Consumer;
  socket_: Socket;
  serverConsumerTransportId: string;
  [key: string]: any;
}

export interface ScreenState {
  mainScreenPerson?: string;
  mainScreenProducerId?: string;
  mainScreenFilled: boolean;
  adminOnMainScreen: boolean;
}

export interface GridSizes {
  gridWidth?: number;
  gridHeight?: number;
  altGridWidth?: number;
  altGridHeight?: number;
}

export interface ComponentSizes {
  mainWidth: number;
  mainHeight: number;
  otherWidth: number;
  otherHeight: number;
}

export interface AudioDecibels {
  name: string;
  averageLoudness: number;
}

export type ShowAlert = (options: { message: string; type: 'success' | 'danger' | 'info'; duration?: number }) => void;

export interface CoHostResponsibility {
  name: string;
  value: boolean;
  dedicated: boolean;
}

export interface VidCons {
  width: number | { ideal?: number; max?: number; min?: number };
  height: number | { ideal?: number; max?: number; min?: number };
}

export type Settings = [string, string, string, string];

export interface Message {
  sender: string;
  receivers: string[];
  message: string;
  timestamp: string;
  group: boolean;
}

export type MainSpecs = {
  mediaOptions: string;
  audioOptions: string;
  videoOptions: string;
  videoType: string;
  videoOptimized: boolean;
  recordingDisplayType: 'video' | 'media' | 'all';
  addHLS: boolean;
};

export type DispSpecs = {
  nameTags: boolean;
  backgroundColor: string;
  nameTagsColor: string;
  orientationVideo: string;
};

export type TextSpecs = {
  addText: boolean;
  customText?: string;
  customTextPosition?: string;
  customTextColor?: string;
};

export interface UserRecordingParams {
  mainSpecs: MainSpecs;
  dispSpecs: DispSpecs;
  textSpecs?: TextSpecs;
}

export type AltDomains = {
  [key: string]: string;
};

export type RequestPermissionAudioType = () => Promise<string>;
export type RequestPermissionCameraType = () => Promise<string>;

export type ControlsPosition = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';
export type InfoPosition = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';

export interface Poll {
  id: string;
  question: string;
  type: string;
  options: string[];
  votes: number[];
  status: string;
  voters?: Record<string, number>;
  [key: string]: any;
}

export interface WaitingRoomParticipant {
  name: string;
  id: string;
}

export interface ModalPositionStyle {
  justifyContent: string;
  alignItems: string;
}

export interface OverlayPositionStyle {
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
}

export type EventType = 'conference' | 'webinar' | 'chat' | 'broadcast' | 'none';

export interface PollUpdatedData {
  polls?: Poll[];
  poll: Poll;
  status: string;
}

export interface BreakoutParticipant {
  name: string;
  breakRoom?: number | null;
}

export interface BreakoutRoomUpdatedData {
  forHost?: boolean;
  newRoom?: number;
  members?: Participant[];
  breakoutRooms?: BreakoutParticipant[][];
  status?: string;
  /** Server deadline (epoch ms) when a timer runs; the server ends the rooms itself. */
  endsAt?: number | null;
  /** The server's clock when it sent this update (corrects client clock skew). */
  serverNow?: number | null;
  /** The timer's length in seconds, as the host set it. */
  timerSeconds?: number | null;
  /** On "ended": "host" (stopped by the host) or "timer" (time ran out). */
  endReason?: string | null;
  /** Only the timer changed (extend / set / clear). */
  timerOnly?: boolean;
  /** The host's current breakout room (-1: the main room). */
  hostBreakoutRoom?: number | null;
}

export interface ConsumeSocket {
  [ip: string]: Socket;
}

export interface WhiteboardUser {
  name: string;
  useBoard: boolean;
}

export interface ShapePayload {
  type: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  thickness: number;
  lineType: string;
  [key: string]: any;
}

export interface Shapes {
  action: string;
  payload: ShapePayload;
}

export interface WhiteboardData {
  shapes: Shapes[];
  redoStack: Shapes[];
  undoStack: Shapes[];
  useImageBackground: boolean;
}

export type SeedData = {
  member?: string;
  host?: string;
  eventType?: EventType;
  participants?: Participant[];
  messages?: Message[];
  polls?: Poll[];
  breakoutRooms?: BreakoutParticipant[][];
  requests?: Request[];
  waitingList?: WaitingRoomParticipant[];
  whiteboardUsers?: WhiteboardUser[];
};

export interface MeetingRoomParams {
  backendAudioDenoise?: { enabled: boolean; profile?: 'arnndn' }; // Optional; omitted uses the account preset.
  itemPageLimit: number;
  mediaType: 'audio' | 'video';
  addCoHost: boolean;
  targetOrientation: 'landscape' | 'neutral' | 'portrait';
  targetOrientationHost: 'landscape' | 'neutral' | 'portrait';
  targetResolution: 'qhd' | 'fhd' | 'hd' | 'sd' | 'QnHD';
  targetResolutionHost: 'qhd' | 'fhd' | 'hd' | 'sd' | 'QnHD';
  type: EventType;
  audioSetting: 'allow' | 'approval' | 'disallow';
  videoSetting: 'allow' | 'approval' | 'disallow';
  screenshareSetting: 'allow' | 'approval' | 'disallow';
  chatSetting: 'allow' | 'disallow';
}

export interface RecordingParams {
  recordingAudioPausesLimit: number;
  recordingAudioSupport: boolean;
  recordingAudioPeopleLimit: number;
  recordingAudioParticipantsTimeLimit: number;
  recordingVideoPausesLimit: number;
  recordingVideoSupport: boolean;
  recordingVideoPeopleLimit: number;
  recordingVideoParticipantsTimeLimit: number;
  recordingAllParticipantsSupport: boolean;
  recordingVideoParticipantsSupport: boolean;
  recordingAllParticipantsFullRoomSupport: boolean;
  recordingVideoParticipantsFullRoomSupport: boolean;
  recordingPreferredOrientation: 'landscape' | 'portrait';
  recordingSupportForOtherOrientation: boolean;
  recordingMultiFormatsSupport: boolean;
  recordingHLSSupport: boolean;
  recordingAudioPausesCount?: number;
  recordingVideoPausesCount?: number;
}

export interface RecordParams {
  recordingAudioPausesLimit: number;
  recordingAudioPausesCount: number;
  recordingAudioSupport: boolean;
  recordingAudioPeopleLimit: number;
  recordingAudioParticipantsTimeLimit: number;
  recordingVideoPausesCount: number;
  recordingVideoPausesLimit: number;
  recordingVideoSupport: boolean;
  recordingVideoPeopleLimit: number;
  recordingVideoParticipantsTimeLimit: number;
  recordingAllParticipantsSupport: boolean;
  recordingVideoParticipantsSupport: boolean;
  recordingAllParticipantsFullRoomSupport: boolean;
  recordingVideoParticipantsFullRoomSupport: boolean;
  recordingPreferredOrientation: string;
  recordingSupportForOtherOrientation: boolean;
  recordingMultiFormatsSupport: boolean;
}

export type AParamsType = {
  encodings: RtpEncodingParameters[];
  codecOptions?: ProducerCodecOptions;
};

export type HParamsType = {
  encodings: RtpEncodingParameters[];
  codecOptions?: ProducerCodecOptions;
};

export type VParamsType = {
  encodings: RtpEncodingParameters[];
  codecOptions?: ProducerCodecOptions;
};

export type ScreenParamsType = {
  encodings: RtpEncodingParameters[];
  codecOptions?: ProducerCodecOptions;
};

export interface CreateRoomOptions {
  backendAudioDenoise?: { enabled: boolean; profile?: 'arnndn' };
  action: 'create' | 'join';
  meetingID: string;
  duration: number;
  capacity: number;
  userName: string;
  scheduledDate: number;
  secureCode: string;
  eventType: 'conference' | 'webinar' | 'chat' | 'broadcast';
  recordOnly: boolean;
  eventStatus: 'active' | 'inactive';
  startIndex: number;
  pageSize: number;
  safeRoom: boolean;
  autoStartSafeRoom: boolean;
  safeRoomAction: 'warn' | 'kick' | 'ban';
  dataBuffer: boolean;
  bufferType: 'images' | 'audio' | 'all';
  supportSIP: boolean;
  directionSIP: 'inbound' | 'outbound' | 'both';
  preferPCMA: boolean;
}

export interface CreateMediaSFURoomOptions {
  backendAudioDenoise?: { enabled: boolean; profile?: 'arnndn' };
  action: 'create';
  duration: number;
  capacity: number;
  userName: string;
  scheduledDate?: number;
  secureCode?: string;
  eventType?: 'conference' | 'webinar' | 'chat' | 'broadcast';
  meetingRoomParams?: MeetingRoomParams;
  recordingParams?: RecordingParams;
  recordOnly?: boolean;
  safeRoom?: boolean;
  autoStartSafeRoom?: boolean;
  safeRoomAction?: 'warn' | 'kick' | 'ban';
  dataBuffer?: boolean;
  bufferType?: 'images' | 'audio' | 'all';
  supportSIP?: boolean;
  directionSIP?: 'inbound' | 'outbound' | 'both';
  preferPCMA?: boolean;
  /**
   * Preferred media continent. Without `regionStrict` this is best-effort: the room may be placed elsewhere when no
   * healthy media server is available there.
   */
  region?: 'asia' | 'europe' | 'us' | 'general';
  /**
   * With a continent `region`, place media only there; the create fails (HTTP 503, code `region-unavailable`) instead
   * of falling back. Needs a server release that supports it (older servers refuse with `region-strict-unsupported`).
   */
  regionStrict?: boolean;
  /** Turn the room's waiting room on: participants wait until the host admits them. Default false. */
  waitRoom?: boolean;
  /**
   * Ask for the sign-language assistant in this room (MediaSFU Cloud, production API key). `true` reads the creating
   * user's signing; an object picks who is read and what the assistant adds. Billed per started minute from the
   * account's sign credit only. Without enough credit the create is refused (`code: 'SIGN_CREDITS_REQUIRED'`) unless
   * `required: false`, in which case the room opens and `signAssist.state` is `'refused'` with the reason.
   */
  signAssist?: SignAssistRequest;
  /**
   * Fields to send beside the typed ones, for server fields this SDK does not type yet. Typed fields that are set win;
   * `action`, `userName`, `meetingID` and the credentials can never be set here. The server validates them.
   */
  extra?: Record<string, unknown>;
}

/** What a room create may ask of the sign-language assistant. */
export interface SignAssistOptions {
  /**
   * Participant names (2-10 letters or digits, starting with a letter; at most 4) whose signing is read. Defaults to
   * the creating `userName`. An empty list with the avatar on is avatar-only: speech is captioned and signed by the avatar.
   */
  signers?: string[];
  /** Show the signing avatar. Default true. */
  avatar?: boolean;
  /** Speak what the signers sign into the room as the assistant's own audio. Needs at least one signer. Default false. */
  voice?: boolean;
  /** Refuse the whole create when the assistant cannot come. Default true; `false` opens the room without it. */
  required?: boolean;
  /**
   * The sign language the avatar signs in (ISO 639-3): `'ase'` American Sign Language (the default) or another code
   * MediaSFU lists now (`getSignAssistLanguagesOnMediaSFU`). A language whose `readsSigning` is false is avatar only:
   * leave `signers` empty and `voice` off. A code MediaSFU does not list is refused (`SIGN_LANGUAGE_NOT_SUPPORTED`).
   */
  signLanguage?: string;
  /**
   * The language sign readings come out in: the captions from signing, the spoken voice and the caption stream (not the
   * sign language the avatar signs in). A code such as `'fr'`, `'es'` or `'pt-BR'`; unset or `''` is English. A code
   * MediaSFU does not support is refused (`SIGN_ASSIST_LANGUAGE_UNSUPPORTED`). No change to the price.
   */
  outputLanguage?: string;
}

/** A sign language MediaSFU offers now (`GET /v1/sign-assist/languages`). */
export interface SignAssistLanguage {
  /** ISO 639-3 code, for example `'ase'` (ASL) or `'bfi'` (BSL). */
  code: string;
  /** For people, for example "British Sign Language (BSL)". */
  label: string;
  /** Short name, for example "BSL". */
  short?: string;
  /** False: the avatar signs what is said, and nobody's signing is read (no signers, no voice, no captions from signing). */
  readsSigning: boolean;
  /** The language a create gets without `signLanguage`. */
  default?: boolean;
}

/** What MediaSFU says about an assistant's sign language, in a create answer and a status read. */
export interface SignAssistLanguageFields {
  /** ISO 639-3 code (`'ase'` unless the create asked for another). */
  signLanguage?: string;
  signLanguageLabel?: string;
  /** False: this assistant reads nobody's signing, so screens hide "Who signs" and the captions from signing. */
  readsSigning?: boolean;
  /**
   * The language sign readings come out in: `''` is English, else a code such as `'fr'`. Missing from an older server,
   * where readings are in English and the language cannot be changed.
   */
  outputLanguage?: string;
}

/** `signAssist` on a room create: `true` (read the creating user's signing) or the options. */
export type SignAssistRequest = true | SignAssistOptions;

/** Codes MediaSFU answers when it refuses sign assist (HTTP `code`, or `signAssist.reason` when `required: false`). */
export type SignAssistRefusalCode =
  | 'SIGN_ASSIST_INVALID'
  | 'SIGN_ASSIST_UNAVAILABLE'
  | 'SIGN_ASSIST_BUSY'
  | 'SIGN_ASSIST_KEY_NOT_ALLOWED'
  | 'SIGN_ASSIST_PRODUCTION_ONLY'
  | 'SIGN_ASSIST_NOT_ENABLED'
  | 'SIGN_ASSIST_SUBSCRIPTION_REQUIRED'
  | 'SIGN_ASSIST_NAME_RESERVED'
  | 'SIGN_LANGUAGE_NOT_SUPPORTED'
  | 'SIGN_ASSIST_LANGUAGE_UNSUPPORTED'
  | 'SIGN_ASSIST_LANGUAGE_UNAVAILABLE'
  | 'SIGN_CREDITS_REQUIRED';

/** The assistant's state in a create answer. */
export type SignAssistCreateState = 'joining' | 'joined' | 'ended' | 'refused';

/** `signAssist` in a create answer, as MediaSFU returns it. A refused assistant carries only `state` and `reason`. */
export interface SignAssistCreateResult extends SignAssistLanguageFields {
  state: SignAssistCreateState;
  /** The assistant's participant name in the room (`capsign`). */
  member?: string;
  /** Per started minute, in US dollars, from sign credit. */
  ratePerMinuteUsd?: number;
  /** Most minutes the held sign credit covers. */
  maxMinutes?: number;
  avatar?: boolean;
  signers?: string[];
  voice?: boolean;
  /** Why the assistant did not come (state `'refused'`). */
  reason?: SignAssistRefusalCode | (string & {});
}

/** Where to read the assistant's captions: send `token` as a Bearer header, never in the URL. */
export interface SignAssistCaptionStream {
  url: string;
  token: string;
  /** ISO time the token stops working; read the status again for a fresh one. */
  expiresAt: string;
}

/** `GET /v1/rooms/:roomName/sign-assist` and `.../sign-assist/stop` answer `{ signAssist: SignAssistStatus }`. */
export interface SignAssistStatus extends SignAssistLanguageFields {
  state: 'starting' | 'joining' | 'joined' | 'ended';
  room: string;
  /** Minutes billed so far. */
  minutes: number;
  chargedUsd: number;
  ratePerMinuteUsd: number;
  maxMinutes: number;
  avatar: boolean;
  signers: string[];
  voice: boolean;
  stopReason: string | null;
  startedAt: string | null;
  endedAt: string | null;
  /** Present on the status read while the assistant is in the room; `null` once it has ended. */
  captions?: SignAssistCaptionStream | null;
}

export interface JoinMediaSFURoomOptions {
  action: 'join';
  meetingID: string;
  userName: string;
  secureCode?: string;
  /** Fields to send beside the typed ones (see `CreateMediaSFURoomOptions.extra`). */
  extra?: Record<string, unknown>;
}

export interface ResponseJoinLocalRoom {
  /** Authoritative configured room capacity, when supplied by the server. */
  capacity?: number;
  rtpCapabilities?: RtpCapabilities | null;
  isHost: boolean;
  eventStarted: boolean;
  isBanned: boolean;
  hostNotJoined: boolean;
  eventRoomParams: MeetingRoomParams;
  recordingParams: RecordingParams;
  secureCode: string;
  mediasfuURL: string;
  apiKey: string;
  apiUserName: string;
  allowRecord: boolean;
}

export interface ResponseJoinRoom {
  /** Authoritative configured room capacity, when supplied by the server. */
  capacity?: number;
  rtpCapabilities?: RtpCapabilities | null;
  success: boolean;
  roomRecvIPs: string[];
  meetingRoomParams: MeetingRoomParams;
  recordingParams: RecordingParams;
  secureCode: string;
  recordOnly: boolean;
  isHost: boolean;
  safeRoom: boolean;
  autoStartSafeRoom: boolean;
  safeRoomStarted: boolean;
  safeRoomEnded: boolean;
  reason?: string;
  banned?: boolean;
  suspended?: boolean;
  noAdmin?: boolean;
  /** The media server accepts audio shared with a screen share ("screen-audio" producers). */
  supportsScreenAudio?: boolean;
  /** participant-rejoin-v1: a newer connection of this participant holds the room. */
  sessionReplaced?: boolean;
  /** participant-rejoin-v1: the controller's sequence for this connection (sent back only by automatic reconnects). */
  sessionSeq?: number;
  supportsSessionReplace?: boolean;
}

export interface AllMembersData {
  members: Participant[];
  requests: Request[];
  coHost?: string;
  coHostResponsibilities: CoHostResponsibility[];
}

export interface AllMembersRestData {
  members: Participant[];
  settings: Settings;
  coHost?: string;
  coHostResponsibilities: CoHostResponsibility[];
}

export interface UserWaitingData {
  name: string;
}

export interface AllWaitingRoomMembersData {
  waitingParticipants?: WaitingRoomParticipant[];
  waitingParticipantss?: WaitingRoomParticipant[];
}

export interface BanData {
  name: string;
}

export interface UpdatedCoHostData {
  coHost: string;
  coHostResponsibilities: CoHostResponsibility[];
}

export interface ParticipantRequestedData {
  userRequest: Request;
}

export interface ScreenProducerIdData {
  producerId: string;
}

export interface UpdateMediaSettingsData {
  settings: Settings;
}

export interface ProducerMediaPausedData {
  producerId: string;
  kind: 'audio';
  name: string;
}

export interface ProducerMediaResumedData {
  kind: 'audio';
  name: string;
}

export interface ProducerMediaClosedData {
  producerId: string;
  kind: 'audio' | 'video' | 'screenshare';
  name: string;
}

export interface ControlMediaHostData {
  type: 'all' | 'audio' | 'video' | 'screenshare';
}

export interface ReceiveMessageData {
  message: Message;
}

export interface MeetingTimeRemainingData {
  timeRemaining: number;
}

export interface MeetingStillThereData {
  timeRemaining: number;
}

export interface UpdateConsumingDomainsData {
  domains: string[];
  alt_domains: AltDomains;
}

export interface RecordingNoticeData {
  state: string;
  userRecordingParam: UserRecordingParams;
  pauseCount: number;
  timeDone: number;
}

export interface TimeLeftRecordingData {
  timeLeft: number;
}

export interface StoppedRecordingData {
  state: string;
  reason?: string;
}

export interface HostRequestResponseData {
  requestResponse: RequestResponse;
}

export interface SafeRoomNoticeData {
  state: string;
}

export interface UnSafeData {
  time: number;
  evidence: RecordingImageData;
}

export interface UnsafeAlertData {
  name: string;
}

export interface DataBufferNotice {
  state: string;
}

export interface AudioData {
  audioBuffer: AudioBuffer;
}

export interface RecordingImageData {
  jpegBuffer: ImageData;
}

export type StyleDictionary = Record<string, string | number | undefined>;

export interface CustomVideoCardOptions {
  participant: Participant;
  stream: MediaStream | null;
  width: number;
  height: number;
  imageSize?: number;
  doMirror?: string;
  showControls?: boolean;
  showInfo?: boolean;
  name?: string;
  backgroundColor?: string;
  onVideoPress?: () => void;
  parameters?: any;
}

export interface CustomAudioCardOptions {
  name: string;
  barColor: boolean;
  textColor: string;
  imageSource: string;
  roundedImage: boolean;
  imageStyle?: StyleDictionary;
  parameters?: any;
}

export interface CustomMiniCardOptions {
  initials: string;
  fontSize: string;
  customStyle?: boolean;
  name: string;
  showVideoIcon: boolean;
  showAudioIcon: boolean;
  imageSource: string;
  roundedImage: boolean;
  imageStyle?: StyleDictionary;
  parameters?: any;
}

export interface CustomPreJoinPageOptions {
  localLink?: string;
  connectMediaSFU?: boolean;
  parameters: any;
  credentials?: { apiUserName: string; apiKey: string };
  returnUI?: boolean;
  noUIPreJoinOptions?: CreateMediaSFURoomOptions | JoinMediaSFURoomOptions;
  createMediaSFURoom?: any;
  joinMediaSFURoom?: any;
}

export type CustomRenderer<Result, Options> = (options: Options) => Result;

export interface ButtonTouch<TIcon = unknown, TElement = unknown> {
  name?: string;
  icon?: TIcon;
  alternateIcon?: TIcon;
  onPress?: () => void;
  backgroundColor?: {
    default?: string;
  };
  active?: boolean;
  alternateIconComponent?: TElement;
  iconComponent?: TElement;
  customComponent?: TElement;
  color?: string;
  activeColor?: string;
  inActiveColor?: string;
  show?: boolean;
  disabled?: boolean;
}

export interface CustomButton<TIcon = unknown, TElement = unknown> {
  action: () => void;
  show: boolean;
  backgroundColor?: string;
  disabled?: boolean;
  icon?: TIcon;
  iconStyle?: Record<string, any>;
  text?: string;
  textStyle?: Record<string, any>;
  customComponent?: TElement;
}

export interface CustomButtonsOptions<TIcon = unknown, TElement = unknown> {
  buttons: CustomButton<TIcon, TElement>[];
}

export interface WhiteboardUpdatedData {
  status: 'started' | 'ended';
  whiteboardUsers: WhiteboardUser[];
  members: Participant[];
  whiteboardData: WhiteboardData;
}

export interface WhiteboardActionData {
  action: string;
  payload: ShapePayload;
}

export type Shape = Shapes;

export type CreateWebRTCTransportResponse = {
  id: string;
  dtlsParameters: DtlsParameters;
  iceCandidates: IceCandidate[];
  iceParameters: IceParameters;
  error?: string;
};

// Additional types needed by Vue components
export interface PreJoinPageParameters {
  imgSrc?: string;
  showAlert?: ShowAlert;
  updateIsLoadingModalVisible: (visible: boolean) => void;
  connectSocket: any; // ConnectSocketType - avoiding circular dependency
  connectLocalSocket?: any; // ConnectLocalSocketType - avoiding circular dependency
  updateSocket: (socket: Socket) => void;
  updateLocalSocket?: (socket: Socket) => void;
  updateValidated: (validated: boolean) => void;
  updateApiUserName: (userName: string) => void;
  updateApiToken: (token: string) => void;
  updateLink: (link: string) => void;
  updateRoomName: (roomName: string) => void;
  updateMember: (member: string) => void;
}

export interface Credentials {
  apiUserName: string;
  apiKey: string;
}

export interface CreateJoinRoomResponse {
  message: string;
  roomName: string;
  secureCode?: string;
  publicURL: string;
  link: string;
  secret: string;
  success: boolean;
  /** The sign-language assistant's state, when the create asked for `signAssist`. */
  signAssist?: SignAssistCreateResult;
}

export interface CreateJoinRoomError {
  error: string;
  success?: boolean;
  /** The server's refusal code, when it sent one (for example `SIGN_CREDITS_REQUIRED`). */
  code?: string;
  /** The HTTP status of a refused request. */
  status?: number;
}

export interface CreateJoinRoomResult {
  data: CreateJoinRoomResponse | CreateJoinRoomError | null;
  success: boolean;
  /**
   * The server's whole JSON reply, as received, on success and on refusal: read reply fields this SDK does not type
   * yet. Absent when the request never reached the server or the reply was not a JSON object.
   */
  raw?: Record<string, unknown>;
}

export interface PendingRequestStorage {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
}

export type CreateJoinRoomType = (options: {
  payload: CreateMediaSFURoomOptions | JoinMediaSFURoomOptions;
  apiUserName: string;
  apiKey: string;
  localLink?: string;
}) => Promise<CreateJoinRoomResult>;

export interface CreateRoomOnMediaSFUOptions {
  payload: CreateMediaSFURoomOptions;
  apiUserName: string;
  apiKey: string;
  /**
   * Makes a retry of your own safe: the same key returns the same room for 24 hours. 8 to 128 characters, no spaces.
   * Without one, the SDK sends a new key with every create, and the same key again when the answer was lost.
   */
  idempotencyKey?: string;
  localLink?: string;
  pendingRequestStorage?: PendingRequestStorage;
}

export type CreateRoomOnMediaSFUType = (
  options: CreateRoomOnMediaSFUOptions,
) => Promise<CreateJoinRoomResult>;

export type JoinRoomOnMediaSFUType = (options: {
  payload: JoinMediaSFURoomOptions;
  apiUserName: string;
  apiKey: string;
  localLink?: string;
}) => Promise<CreateJoinRoomResult>;

export interface WelcomePageParameters {
  imgSrc?: string;
  showAlert?: ShowAlert;
  updateIsLoadingModalVisible: (visible: boolean) => void;
  connectSocket: any; // ConnectSocketType - avoiding circular dependency
  updateSocket: (socket: Socket) => void;
  updateValidated: (validated: boolean) => void;
  updateApiUserName: (apiUserName: string) => void;
  updateApiToken: (apiToken: string) => void;
  updateLink: (link: string) => void;
  updateRoomName: (roomName: string) => void;
  updateMember: (userName: string) => void;
}

export interface PreJoinPageOptions {
  localLink?: string;
  connectMediaSFU?: boolean;
  parameters: PreJoinPageParameters;
  credentials?: Credentials;
  returnUI?: boolean;
  noUIPreJoinOptions?: CreateMediaSFURoomOptions | JoinMediaSFURoomOptions;
  createMediaSFURoom?: CreateRoomOnMediaSFUType;
  joinMediaSFURoom?: JoinRoomOnMediaSFUType;
}

// ResponseLocalConnection types moved to SocketManager.ts to avoid duplicates
// export interface ResponseLocalConnection {
//   socket?: Socket;
//   data?: ResponseLocalConnectionData;
// }

// export interface ResponseLocalConnectionData {
//   socketId: string;
//   mode: string;
//   apiUserName?: string;
//   apiKey?: string;
//   allowRecord: boolean;
//   meetingRoomParams_: MeetingRoomParams;
//   recordingParams_: RecordingParams;
// }

export type SleepType = (options: { ms: number }) => Promise<void>;

// Participant method types
export type MuteParticipantsType = (options: any) => Promise<void>;
export type MessageParticipantsType = (options: any) => void;
export type RemoveParticipantsType = (options: any) => Promise<void>;

// Consumer types - import from consumer-types file
