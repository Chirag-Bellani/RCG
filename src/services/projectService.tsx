import {apiPost} from './env/apiUtility';

export const projectData = async (projectType: string, yearId: number) => {
  try {
    let formData = new FormData();
    formData.append('type', projectType);
    formData.append('year_id', yearId);

    const response = await apiPost('get-project-list-by-category', formData);

    if (response.success) {
      return response.data;
    } else {
      return {success: false, message: response.message};
    }
  } catch (error) {
    if(error instanceof Error)
    console.error('Error fetching project list by category:', error.message);
    return {
      success: false,
      message: 'An error occurred while fetching project list.',
    };
  }
};
