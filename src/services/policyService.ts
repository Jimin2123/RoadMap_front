import { YouthPolicyListResponse } from '../types/interfaces/apis/youthPolicy/YouthPolicyListResponse';
import axiosInstance from '../utils/axiosInstance';

export const getPolicyListServiceForMember = async (): Promise<YouthPolicyListResponse> => {
  const response = await axiosInstance.get<YouthPolicyListResponse>(`/api/v1/policy/for-member`);

  return response.data;
};

export const getPolicyListService = async (page: number, size: number): Promise<YouthPolicyListResponse> => {
  const response = await axiosInstance.get<YouthPolicyListResponse>(`/api/v1/policy?page=${page}&size=${size}`);
  return response.data;
};
