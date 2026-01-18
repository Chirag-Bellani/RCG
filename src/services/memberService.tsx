import {apiPost} from './env/apiUtility';

export const getMemberData = async (type: string) => {
  try {
    let formData = new FormData();
    formData.append('member_type', type);

    const response = await apiPost('get-member-list-by-type');

    if (response.success) {
      return response.data;
    } else {
      return {success: false, message: response.message};
    }
  } catch (error) {
    if(error instanceof Error)
    console.error('Error fetching member list by type:', error.message);
    return {
      success: false,
      message: 'An error occurred while fetching member list.',
    };
  }
};

export const getBODData = async (yearId: number) => {
  try {
    let formData = new FormData();
    formData.append('year_id', yearId);

    const response = await apiPost('get-bod-list-by-year', formData);

    if (response.success) {
      return response.data;
    } else {
      return {success: false, message: response.message};
    }
  } catch (error) {
    if(error instanceof Error)
    console.error('Error fetching bod list by year:', error.message);
    return {
      success: false,
      message: 'An error occurred while fetching bod list.',
    };
  }
};
