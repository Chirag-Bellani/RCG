import { apiPost } from "./env/apiUtility";

export const jobData = async (type: string) => {
    try {
        let formData = new FormData();
        formData.append('type', type);

        const response = await apiPost('get-job-vacancy-list-by-type', formData);

        if (response.success) {
            return response.data;
        } else {
            return { success: false, message: response.message };
        }
    } catch (error) {
        if(error instanceof Error)
        console.error('Error fetching job vacancy list:', error.message);
        return {
            success: false,
            message: 'An error occurred while fetching job vacancy list.',
        };
    }
};
