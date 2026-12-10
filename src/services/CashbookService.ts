
import type { CashbookResponseDto } from "@/entities/CashbookResponseDto";
import { axiosInstance } from "./ApiClient";
import { CashbookRequestDto } from "@/entities/CashbookRequestDto";


const CashbookService = {
  getAllAccessible: async (): Promise<CashbookResponseDto[]> => {
    const response = await axiosInstance.get<CashbookResponseDto[]>(
      "api/cashbooks",
    );

    return response.data;
  },

  getByBusinessId: async (
    businessId: number | string,
  ): Promise<CashbookResponseDto[]> => {
    const response = await axiosInstance.get<CashbookResponseDto[]>(
      `api/cashbooks/business/${businessId}`,
    );

    return response.data;
  },

  create: async (
    payload: CashbookRequestDto,
  ): Promise<CashbookResponseDto> => {
    const response = await axiosInstance.post<CashbookResponseDto>(
      "api/cashbooks",
      payload,
    );

    return response.data;
  },
};

export default CashbookService;
