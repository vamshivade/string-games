import {
  apiHandler,
  apiHandlerWithoutToken,
  apiHandlerWithFile,
} from "../ApiHandler";
import { REQUEST_METHODS } from "../RequestMethods";

export const handleInputFocus = (e) => {
  e.target.parentNode.classList.add("input-grp-focus");
};

export const handleInputBlur = (e) => {
  e.target.parentNode.classList.remove("input-grp-focus");
};

export const cancelApiRequest = (controllers) => {
  for (const controller of controllers) {
    controller.abort();
  }
};

// home-page api start

export const GetLeaderBoardData = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/leaderboard`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

// exported from ip react///
export const GetGeneralApi = async (body) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/general-setting`,
      {},
      body
    );
    return response;
  } catch (error) {
    return error;
  }
};
export const GetWithdrawHistoryApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/withdraws/history`,
      {},
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const GetReferralData = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/UserReferralboard`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetLeaderBoardScrollData = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/getleaderboard`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};
export const GetTokenData = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/gettoken`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const UserGameApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/all-games`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const TaskApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/gettask`,
      {},

      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const TaskStatus = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/taskstatus`,
      data,
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const adsgramTaskStatus = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/adRewards`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const UserTaskApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/getusertasks`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const UserAdsPlayed = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/adsPlayed`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetFavoriteApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/like/get`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetFavoriteSearchApi = async (search, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/like/get?search=${search}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetAllGameSearchApi = async (search, controller) => {
  try {
    const response = await apiHandlerWithoutToken(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/all-games?search=${search}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetMessagesApi = async (controller) => {
  try {
    const response = await apiHandlerWithoutToken(
      REQUEST_METHODS.GET,
      `/api/v1/users/messages`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const HandleFeedbackSubmitApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/feedback/store`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const DailyRewardsClaim = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/addclaim`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};
export const GetClaimdata = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/getclaimreward`,
      {},
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const GetGameApi = async (limit, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/fronts/all-game-results?limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetTicketApi = async (currentPage, limit, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/referral/histories?page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserDataApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/profile`,
      {},
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const GetTopPlayedApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/top-played`,
      {},
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const HandleDisableApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/disable-otp`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const UpdateProfileApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.PATCH,
      `/api/v1/users/update-profile`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const HandleChangePasswordApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/change-password`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetGameHistoryApi = async (currentPage, limit, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/gamelog?page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetGameHistorySearchApi = async (
  startDate,
  endDate,
  currency,
  inhouse,
  options,
  game,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/gamelog?startDate=${startDate}&endDate=${endDate}&currency=${currency}&type=${inhouse}&winstatus=${options}&search=${game}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetTransitionHistoryApi = async (
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/transaction?page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetTransitionHistorySearchApi = async (
  startDate,
  endDate,
  currency,
  method,
  walletType,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/transaction?startDate=${startDate}&endDate=${endDate}&currency=${currency}&search=${method}&diff_wallet=${walletType}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const OtpVerificationApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/validate-otp`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GenerateOtpApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/generate-otp`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const HandleOtpSubmitApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/validate-otp`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

// export const GetGeneralApi = async (controller) => {
//   try {
//     const response = await apiHandler(
//       REQUEST_METHODS.GET,
//       `/api/v1/users/general-setting`,
//       {},
//       controller
//     );
//     return response;
//   } catch (error) {
//     return error;
//   }
// };

export const GetChangeCurrencyApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/wallets/change-wallet/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetBonusApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/bonus/get`,
      {},
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const GetBonusLogApi = async (currentPage, limit, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/bonus/all?page=${currentPage}&limit=${limit}`,
      {},
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const GetLuckyLoserApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/weekly-loser-user`,
      {},
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const GetBonusLogSearchApi = async (
  startDate,
  endDate,
  trx,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/bonus/all?startDate=${startDate}&endDate=${endDate}&bonus_type=${trx}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const GetBannerApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/banners`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetCurrancyApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/wallets/currency`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetWalletMethodApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/wallets/method`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetCurrencyApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/wallets/method-currency/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetDepositMethodsApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/wallets/deposit-payment-methods/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const CheckBalanceApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/blockchain/wallettransaction`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const CheckDepositsAPi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/deposites/request`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const HandlePaymentApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/deposites/request`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetHistoryApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/transaction-history`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetAllTicketApi = async (currentPage, limit, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/transaction-history?page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetAllTicketSearchApi = async (
  currency,
  method,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/transaction-history?wallet_currency=${currency}&method=${method}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetWithdrawMethodsApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/wallets/withdraw-payment-methods/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const MakeWithdrawApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/withdraws/request`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const getDailyRewardDataApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dailyrewardPlan/get-all`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const getDailyChallangeDataApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/Daily-challenge/get`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const getDailyChallangeCompleteDataApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/Daily-challenge/get-complete`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const getweeklyChallangeDataApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/Weekly-challenge/get`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetSpinDataApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dailyspinrewardhistory/spinData/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const getDailySpinDataApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dailyspinrewardhistory/get/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const postDailySpinValueApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/daily-spin/post`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

// export const GetBonziDataApi = async (id,controller) => {
//   try {
//     const response = await apiHandler(
//       REQUEST_METHODS.GET,
//       `/api/v1/users/dailyspinrewardhistory/spinData/${id}`,
//       {},
//       controller
//     );
//     return response;
//   } catch (error) {
//     return error;
//   }
// };

// export const getBonziSpinDataApi = async (id,controller) => {
//   try {
//     const response = await apiHandler(
//       REQUEST_METHODS.GET,
//       `/api/v1/users/dailyspinrewardhistory/get/${id}`,
//       {},
//       controller
//     );
//     return response;
//   } catch (error) {
//     return error;
//   }
// };

export const fixRewardValueApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/websitevisite/fixamountstore`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const postSpinValueApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/websitevisite/storewebsite`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserDepositApi = async (id, currentPage, limit, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dashboard/show-deposits?wallet_currency=${id}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserDepositSearchApi = async (
  currency,
  startDate,
  endDate,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dashboard/show-deposits?wallet_currency=${currency}&startDate=${startDate}&endDate=${endDate}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const UserGameListApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/getAllGameList`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserInvestsApi = async (id, currentPage, limit, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dashboard/show-invests?wallet_currency=${id}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};
export const GetUserInvestSearchApi = async (
  currency,
  search,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dashboard/show-invests?wallet_currency=${currency}&game=${search}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserLossApi = async (id, currentPage, limit, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dashboard/show-loss-game-logs?wallet_currency=${id}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserLossSearchApi = async (
  currency,
  search,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dashboard/show-loss-game-logs?wallet_currency=${currency}&game=${search}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserReferralApi = async (currentPage, limit, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/referral/histories?page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserReferralSearchApi = async (
  search,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/referral/histories?search=${search}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserWinApi = async (id, currentPage, limit, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dashboard/show-win-game-logs?wallet_currency=${id}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserWinSearchApi = async (
  currency,
  search,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dashboard/show-win-game-logs?wallet_currency=${currency}&game=${search}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserWithdrawApi = async (
  id,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dashboard/show-withdraws?wallet_currency=${id}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserWithdrawSearchApi = async (
  currency,
  startDate,
  endDate,
  currentPage,
  limit,
  controller
) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/dashboard/show-withdraws?wallet_currency=${currency}&startDate=${startDate}&endDate=${endDate}&page=${currentPage}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserUpadateProfileApi = async (formData, controller) => {
  try {
    const response = await apiHandlerWithFile(
      REQUEST_METHODS.POST,
      `/api/v1/users/update-profile-image`,
      formData,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserTicketApi = async (controller) => {
  try {
    const response = await apiHandlerWithFile(
      REQUEST_METHODS.GET,
      `/api/v1/users/tickets`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetTicketsCreateApi = async (formData, controller) => {
  try {
    const response = await apiHandlerWithFile(
      REQUEST_METHODS.POST,
      `/api/v1/users/tickets/create`,
      formData,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetGameDataApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/game/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const HeadTailExistingApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/head-tail/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetCrashHistoryApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/getCrashHistories`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const StopAutoCrashUseApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/auto-crash-game/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const crashPointApi = async (controller) => {
  try {
    const response = await apiHandlerWithoutToken(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/getCrashPoint`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const UpdateCrashCashoutApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/crash-game-status-change/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const HandleBankrollApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/fronts/game-recent/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetHighLowApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/high-low/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetMineGamesApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/play/mine-games/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetUserBankRollsApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/bankrolls/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const RequestBankrollsApi = async (formData, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/bankrolls/request`,
      formData,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetBankrollHistoryApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/bankrolls/histroy/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetBankRollOverviewApi = async (id, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/bankrolls/overview/${id}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const LoginApi = async (data, controller, initData) => {
  // console.log("LoginApi called with data:", data );
  // console.log("LoginApi called with initData:", initData );

  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/login`,
      data,
      controller,
      initData
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const HandleGoogleApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/auth/callback`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const EmailVerifyOTPApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/emailVerifyOTP`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const ResendOtpVerificationApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/resendOTP`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const UserForgetPasswordApi = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/forgot-password`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const UserResetPasswordApi = async (token, data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.PATCH,
      `/api/v1/users/resetPassword/${token}`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const SignupApi = async (data, controller, initData = null) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/signup`,
      data,
      controller,
      initData
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetLiveWinApi = async (controller, page, limit) => {
  try {
    const response = await apiHandlerWithoutToken(
      REQUEST_METHODS.GET,
      `/api/v1/users/fronts/all-live-wins?page=${page}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

export const GetTop10GameResult = async (
  controller,
  userId,
  gameId,
  page,
  limit
) => {
  try {
    const response = await apiHandlerWithoutToken(
      REQUEST_METHODS.GET,
      `/api/v1/users/fronts/top-10-game-results?user_id=${userId}&game_id=${gameId}&page=${page}&limit=${limit}`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

// ==================

// Retrieve All boosters
export const GetBoostersApi = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/booster/getBoosters`,
      {},
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

// Retrieve User boosters
export const GetUserBoosters = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/booster/GetUserBoosters`,
      {},
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const BoosterStatus = async (id, data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/booster/Boosterstatus/${id}`,
      data,
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const GetBoosterApi = async (id, data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/booster/transferurls/${id}`,
      data,
      controller
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const CreateUserbooster = async (data, controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.POST,
      `/api/v1/users/booster/CreateUserbooster`,
      data,
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};

// get ads end time
export const GetAdsEndTime = async (controller) => {
  try {
    const response = await apiHandler(
      REQUEST_METHODS.GET,
      `/api/v1/users/adsEndTime`,
      {},
      controller
    );
    return response;
  } catch (error) {
    return error;
  }
};
