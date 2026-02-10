import axios from "axios";
import { ENV_CONSTANTS } from "./../Constants";

const apiKey = "test";

export const apiHandlerWithoutToken = async (
  method,
  url,
  requestBody = {},
  controller
) => {
  try {
    const baseURL = `${ENV_CONSTANTS.API_SERVER_URL}${url}`;
    const data = {
      method,
      url: baseURL,
      headers: {
        personaltoken: apiKey,
      },
      data: requestBody,
      cancelToken: new axios.CancelToken((cancel) => {
        controller.signal.addEventListener("abort", () => {
          cancel("Request canceled by component unmount.");
        });
      }),
    };
    // axios.interceptors.request.use(request => {
    //   return request
    // })

    // axios.interceptors.response.use(response => {
    //   return response
    // })
    return axios(data)
      .then((response) => response)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error;
      });
  } catch (error) {
    return error;
  }
};

export const apiHandler = async (
  method,
  url,
  requestBody = {},
  controller,
  initData
) => {
  // var decryptedToken = EncryptionUtil.decryptionAES(localStorage.getItem('usertoken'));
  // const Token = decryptedToken;
  const Token = localStorage.getItem("usertoken");
  try {
    const baseURL = `${ENV_CONSTANTS.API_SERVER_URL}${url}`;
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: Token ? `Bearer ${Token}` : [],
      personaltoken: apiKey,
    };

    // Add initData to headers if provided
    if (initData) {
      headers["initdata"] = initData;
    }

    const data = {
      method,
      url: baseURL,
      headers,
      data: requestBody,
      cancelToken: new axios.CancelToken((cancel) => {
        controller.signal.addEventListener("abort", () => {
          cancel("Request canceled by component unmount.");
        });
      }),
    };
    return axios(data)
      .then((response) => response)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error;
      });
  } catch (error) {
    return error;
  }
};

export const apiHandlerWithFile = async (
  method,
  url,
  requestBody = {},
  controller
) => {
  // var decryptedToken = EncryptionUtil.decryptionAES(localStorage.getItem('usertoken'));
  // const Token = decryptedToken;
  const Token = localStorage.getItem("usertoken");
  try {
    const baseURL = `${ENV_CONSTANTS.API_SERVER_URL}${url}`;
    const data = {
      method,
      url: baseURL,
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
        Authorization: Token ? `Bearer ${Token}` : [],
        personaltoken: apiKey,
      },
      data: requestBody,
      cancelToken: new axios.CancelToken((cancel) => {
        controller.signal.addEventListener("abort", () => {
          cancel("Request canceled by component unmount.");
        });
      }),
    };
    return axios(data)
      .then((response) => response)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error;
      });
  } catch (error) {
    return error;
  }
};
