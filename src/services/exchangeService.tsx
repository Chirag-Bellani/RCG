import {apiPost} from './env/apiUtility';

export const exchangeProgram = async (yearId: number) => {
  try {
    let formData = new FormData();
    formData.append('category_id', '');
    formData.append('year_id', yearId);

    const response = await apiPost('get-exchange-program', formData);

    if (response.success) {
      return response.data;
    } else {
      return {success: false, message: response.message};
    }
  } catch (error: unknown) {
    console.error('Error fetching exchange program:', error.message);
    return {
      success: false,
      message: 'An error occurred while fetching exchange program.',
    };
  }
};
