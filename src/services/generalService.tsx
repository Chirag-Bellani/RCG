import { apiPost } from '../services/env/apiUtility';

export const getBannerList = async () => {
  try {
    const response = await apiPost('get-banner-list');

    if (response.success) {
      return response.data;
    } else {
      return { success: false, message: response.message };
    }
  } catch (error) {
    if (error instanceof Error)
      console.error('Error fetching banner list:', error.message);
    return {
      success: false,
      message: 'An error occurred while fetching banner list.',
    };
  }
};
export const getYearList = async () => {
  try {
    const response = await apiPost('get-year-list');

    if (response.success) {
      return response.data;
    } else {
      return { success: false, message: response.message };
    }
  } catch (error) {
    if (error instanceof Error)
      console.error('Error fetching year list:', error.message);
    return {
      success: false,
      message: 'An error occurred while fetching year list.',
    };
  }
};
