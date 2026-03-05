export const MessageTypes = {
  READY: 'ready',
  NAVIGATION: 'navigation',
  USER_ACTION: 'user_action',
} as const;

export type MessageType = (typeof MessageTypes)[keyof typeof MessageTypes];

export interface ReadyPayload {
  remoteName: string;
  version?: string;
}

export interface NavigationPayload {
  path: string;
  params?: Record<string, string>;
}

export interface UserActionPayload {
  action: string;
  data?: unknown;
}

type PayloadMap = {
  [MessageTypes.READY]: ReadyPayload;
  [MessageTypes.NAVIGATION]: NavigationPayload;
  [MessageTypes.USER_ACTION]: UserActionPayload;
};

export interface PostMessage<T extends MessageType = MessageType> {
  type: T;
  payload: T extends keyof PayloadMap ? PayloadMap[T] : never;
  timestamp: number;
  source: string;
}

export function createMessage<T extends MessageType>(
  type: T,
  payload: T extends keyof PayloadMap ? PayloadMap[T] : never,
  source: string,
): PostMessage<T> {
  return {
    type,
    payload,
    timestamp: Date.now(),
    source,
  };
}
