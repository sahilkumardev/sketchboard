import { env } from "@env";

export const APP_URL = env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const IS_PRODUCTION = env.NODE_ENV === "production";

export const BOARDS_ROOT_PATH = "/boards";
