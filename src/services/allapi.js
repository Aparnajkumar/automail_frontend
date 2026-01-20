import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

export const createEmailAPI = async (data) => {
  return await commonAPI("POST", `${serverURL}/api/emails`, data);
};

export const getAllEmailsAPI = async () => {
  return await commonAPI("GET", `${serverURL}/api/emails`);
};

export const deleteEmailAPI = async (id) => {
  return await commonAPI("DELETE", `${serverURL}/api/emails/${id}`);
};

export const manualSendEmailAPI = async (id) => {
  return await commonAPI("POST", `${serverURL}/api/emails/${id}/send`);
};
