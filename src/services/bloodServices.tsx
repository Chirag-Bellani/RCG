import { apiPost } from "./env/apiUtility";

export const BloodData = async () => {
    try {
        const response = await apiPost('get-blood-requirement-list');

        if (response.success) {
            return response.data;
        } else {
            return { success: false, message: response.message };
        }
    } catch (error:any) {
        console.error('Error creating task:', error.message);
        return {
            success: false,
            message: 'An error occurred while fetching blood requirement list.',
        };
    }
};
