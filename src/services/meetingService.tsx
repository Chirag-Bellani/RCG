import { apiPost } from './env/apiUtility';

export const meetingData = async (meetingStatus: string, yearId: string) => {
  try {
    let formData = new FormData();
    formData.append('status', meetingStatus);
    formData.append('year_id', yearId);

    const response = await apiPost('get-meeting-list-by-status', formData);
    console.log('🧪 Raw apiPost response:', response);
    if (response.success) {
      return response.data;
    } else {
      return [];
    }
  } catch (error) {
    if(error instanceof Error)
    console.error('Error fetching meeting list by status:', error.message);
    return {
      success: false,
      message: 'An error occurred while fetching meeting list.',
    };
  }
};
