import * as ImagePicker from 'react-native-image-picker';
import type {
  CameraOptions,
  ImageLibraryOptions,
  ImagePickerResponse,
} from 'react-native-image-picker';

export const launchCamera = (
  options: CameraOptions
): Promise<ImagePickerResponse | { didCancel: true }> => {
  return new Promise((resolve, reject) => {
    ImagePicker.launchCamera(options, response => {
      if (response.didCancel) {
        resolve({ didCancel: true });
      } else if (response.errorCode) {
        reject(new Error(response.errorMessage));
      } else {
        resolve(response);
      }
    });
  });
};

export const launchGallery = (
  options: ImageLibraryOptions
): Promise<ImagePickerResponse | { didCancel: true }> => {
  return new Promise((resolve, reject) => {
    ImagePicker.launchImageLibrary(options, response => {
      if (response.didCancel) {
        resolve({ didCancel: true });
      } else if (response.errorCode) {
        reject(new Error(response.errorMessage));
      } else {
        resolve(response);
      }
    });
  });
};
