import {apiPost} from './env/apiUtility';

export const updateUserDetail = async( formData: FormData) => {
  try {
    const response = await apiPost('update-user-profile', formData);

    if (response.success) {
      return {success: true, data: response.data};
    } else {
      return {success: false, message: response.message};
    }
  } catch (error) {
    if(error instanceof Error)
    console.error('Error creating task:', error.message);
    return {
      success: false,
      message: 'An error occurred while Update User Profile.',
    };
  }
};

export const fetchProfileDetail = async (userId: number) => {
  try {
    let formData = new FormData();
    formData.append('user_id', userId);

    const response = await apiPost('get-user-detail', formData);

    if (response.success) {
      return response.data;
    } else {
      return {success: false, message: response.message};
    }
  } catch (error) {
    if(error instanceof Error)
    console.error('Error fetching profile detail:', error.message);
    return {
      success: false,
      message: 'An error occurred while fetching profile detail.',
    };
  }
};
