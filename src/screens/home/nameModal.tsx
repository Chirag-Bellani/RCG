import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import Modal from 'react-native-modal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { showMessage } from 'react-native-flash-message';
import { updateUserDetail } from '../../services';
import COLORS from '../../constants/color';

interface NameModalProps {
  isModalVisible: boolean;
  toggleModal: () => void;
}
type UserData = {
  name: string;
};  

const UserNameModal :React.FC<NameModalProps> = ({ isModalVisible, toggleModal }) => {
  const [profileName, setProfileName] = useState('');
  const [nameError, setNameError] = useState('');

  const handleUpdatUserName = async (userData: UserData) => {
    try {
      let formData = new FormData();
      formData.append('name', userData.name);

      const { success, message } = await updateUserDetail(formData);

      if (success) {
        showMessage({
          message,
          description: '',
          type: 'success',
        });
        toggleModal();
      } else {
        showMessage({
          message,
          description: '',
          type: 'danger',
        });
      }
    } catch (error) {
      console.error('Error updating user name:', error);
    }
  };

  const handleSave = async () => {
    if (profileName !== '') {
      const userInfoString = await AsyncStorage.getItem('userInfo');
      const userInfo = JSON.parse(userInfoString as string);

      userInfo.name = profileName;
      userInfo.user = 'Old';

      const updatedUserInfoString = JSON.stringify(userInfo);
      await AsyncStorage.setItem('userInfo', updatedUserInfoString);
      handleUpdatUserName(userInfo);
    } else if (profileName === '') {
      setNameError('1');
    } else {
      setNameError('');
    }
  };
  return (
    <Modal
      isVisible={isModalVisible}
      // onBackdropPress={toggleModal}
      hasBackdrop={true}
      animationIn={'slideInUp'}
      animationInTiming={500}
      animationOut={'slideOutDown'}
      animationOutTiming={600}
      backdropColor="grey"
      backdropOpacity={0.6}
      style={styles.modal}
    >
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Profile Details</Text>
        <TextInput
          style={[
            styles.input,
            nameError !== '' && { borderColor: 'red', borderWidth: 1 },
          ]}
          placeholder="Enter your Name"
          placeholderTextColor="#c0c0c0"
          keyboardType="default"
          autoComplete="off"
          value={profileName}
          onChangeText={text => setProfileName(text)}
        />
        {nameError != '' && (
          <Text style={styles.errorText}>* Please enter your name !!</Text>
        )}

        <TouchableOpacity onPress={handleSave} style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Save</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  modal: {
    justifyContent: 'center',
    margin: 20,
    padding: 10,
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 20,
  },
  modalTitle: {
    fontSize: 17,
    // fontWeight: 'bold',
    color: 'black',
    alignSelf: 'center',
    marginBottom: 10,
  },
  input: {
    height: 43,
    borderRadius: 8,
    borderWidth: 1,
    padding: 7,
    marginTop: 10,
    marginBottom: 5,
    paddingHorizontal: 20,
    // backgroundColor: '#f2f2f2',
    color: 'black',
  },
  cancelButton: {
    backgroundColor: COLORS.primaryBackground,
    padding: 8,
    borderRadius: 10,
    marginTop: 10,
  },
  cancelButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
    fontSize: 13,
  },
});

export default UserNameModal;
