// user side paths
const USER = "/";
const USER_RESET_PASSWORD = "/users/password/reset/:token";
const FRONTEND_LOGIN = "/site-login/";
const USER_ACCOUNT = "/account/";
const USER_HISTORY = "/transition-history/";
const USER_GAME_HISTORY = "/game-history/";
const USER_SESSIONS = "/Sessions/";
const USER_VERIFICATION = "/verification/";
const USER_MAINTENANCE_MODE = "/user/maintenance-mode";
const TELEGRAM_REFERRAL = "/tele-referral";
const TELEGRAM_MEDIA = "/media";
const TELEGRAM_INVITE_FRIENDS = "/invite-friends";
const TELEGRAM_LEADERBOARD = "/leader-board";
const TELEGRAM_USER_PROFILE_NEW = "/user-profile-new";
const TELEGRAM_AIRDROP = "/airdrop";
const TELEGRAM_BOOSTER_PURCHASE = "/booster-buy"
const GAMES = {
  LIST: "/games/",
  GET: "/games/:game/:id",
};
// dropdown

const NOINTERNETPOPUP = "/no-internet-popup";

const USER_REFERRAL_PAGE = "/raferral-page/";
const USER_REFERRAL = {
  LIST: "/user-referral",
  GET: "/user-referral/:id",
};
const USER_BONUS = "/my-bonus";
const PROFILE_EDIT = "/edit-profile";
const ROUTES = {
  // user side paths
  USER,
  USER_RESET_PASSWORD,
  USER_MAINTENANCE_MODE,
  FRONTEND_LOGIN,
  USER_ACCOUNT,
  USER_HISTORY,
  USER_GAME_HISTORY,
  USER_SESSIONS,
  USER_VERIFICATION,
  USER_REFERRAL,
  USER_REFERRAL_PAGE,
  USER_BONUS,

  GAMES,
  PROFILE_EDIT,
  TELEGRAM_REFERRAL,
  TELEGRAM_MEDIA,
  TELEGRAM_INVITE_FRIENDS,
  TELEGRAM_LEADERBOARD,
  TELEGRAM_USER_PROFILE_NEW,
  TELEGRAM_AIRDROP,
  TELEGRAM_BOOSTER_PURCHASE,

  NOINTERNETPOPUP,
};

export default ROUTES;
