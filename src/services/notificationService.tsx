import { apiPost } from "./env/apiUtility";

export const notificationData = async () => {
    try {
        const response = await apiPost('get-notification-list');

        if (response.success) {
            return response.data;
        } else {
            return { success: false, message: response.message };
        }
    } catch (error) {
        if(error instanceof Error)
        console.error('Error fetching notification list:', error.message);
        return {
            success: false,
            message: 'An error occurred while fetching notification list.',
        };
    }
};
