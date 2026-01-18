import { apiPost } from '../services/env/apiUtility';

/* =======================
   Common Types
======================= */

type ApiResponse<T = unknown> = {
  success: boolean;
  data?: T;
  message?: string;
};

/* =======================
   Business Services
======================= */

export const businessData = async (
  categoryId: string | number,
  userId: string | number,
): Promise<ApiResponse> => {
  try {
    const formData = new FormData();
    formData.append('user_id', String(userId));
    formData.append('bussines_category_id', String(categoryId));

    const response: ApiResponse = await apiPost(
      'get-business-detail-list',
      formData,
    );

    if (response.success) {
      return { success: true, data: response.data };
    }

    return { success: false, message: response.message };
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'An error occurred while fetching business detail list.';

    console.error('Error fetching business detail list:', message);

    return {
      success: false,
      message,
    };
  }
};

export const getBusinessCategory = async (): Promise<ApiResponse> => {
  try {
    const response: ApiResponse = await apiPost('get-business-categories-list');

    if (response.success) {
      return { success: true, data: response.data };
    }

    return { success: false, message: response.message };
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'An error occurred while fetching business category list.';

    console.error('Error fetching business category list:', message);

    return {
      success: false,
      message,
    };
  }
};

export const handleAddBusiness = async (
  formData: FormData,
): Promise<ApiResponse> => {
  try {
    const response: ApiResponse = await apiPost(
      'add-business-detail',
      formData,
    );

    if (response.success) {
      return {
        success: true,
        data: response.data,
        message: response.message,
      };
    }

    return { success: false, message: response.message };
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'An error occurred while adding business detail.';

    console.error('Error adding business detail:', message);

    return {
      success: false,
      message,
    };
  }
};

export const handleUpdateBusiness = async (
  formData: FormData,
): Promise<ApiResponse> => {
  try {
    const response: ApiResponse = await apiPost(
      'edit-business-detail',
      formData,
    );

    if (response.success) {
      return {
        success: true,
        data: response.data,
        message: response.message,
      };
    }

    return { success: false, message: response.message };
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'An error occurred while updating business detail.';

    console.error('Error updating business detail:', message);

    return {
      success: false,
      message,
    };
  }
};

export const handleDeleteBusiness = async (
  id: string | number,
): Promise<ApiResponse> => {
  try {
    const formData = new FormData();
    formData.append('id', String(id));

    const response: ApiResponse = await apiPost(
      'delete-business-detail',
      formData,
    );

    if (response.success) {
      return {
        success: true,
        data: response.data,
        message: response.message,
      };
    }

    return { success: false, message: response.message };
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'An error occurred while deleting business detail.';

    console.error('Error deleting business detail:', message);

    return {
      success: false,
      message,
    };
  }
};
