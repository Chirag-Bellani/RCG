import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Platform,
  Image,
  Pressable,
  KeyboardAvoidingView,
} from 'react-native';
import DatePickerComponent from '../../components/formComponent/datePickerComponent';
import styles from '../../assets/style/profileEdit';
import Modal from 'react-native-modal';
import { showMessage } from 'react-native-flash-message';
import RadioButtons from '../../components/formComponent/radioButtonComponent';
import { updateUserDetail } from '../../services';
import { launchGallery } from '../../utils';
import COLORS from '../../constants/color';

type HOFEDITModuleProps = {
  isModalVisible: boolean;
  toggleModal: () => void;
  onAction: () => void;
  profileData: any;
};
const HOFEDITModule: React.FC<HOFEDITModuleProps> = ({
  isModalVisible,
  toggleModal,
  onAction,
  profileData,
}) => {
  const [dateOpen, setDateOpen] = useState(false);
  const [showDobPicker, setShowDobPicker] = useState(false);
  const [dobDate, setDobDate] = useState(
    new Date(profileData?.get_selected_member_detail?.dob),
  );
  const [dobDateDisplay, setDobDateDisplay] = useState(
    profileData?.get_selected_member_detail?.dob_dmy,
  );
  const [dobDateServer, setDobDateServer] = useState(
    profileData?.get_selected_member_detail?.dob,
  );
  const [showDoaPicker, setShowDoaPicker] = useState(false);
  const [doaDate, setDoaDate] = useState(
    new Date(profileData?.get_selected_member_detail?.doa),
  );
  const [doaDateDisplay, setDoaDateDisplay] = useState(
    profileData?.get_selected_member_detail?.doa_dmy,
  );
  const [doaDateServer, setDoaDateServer] = useState(
    profileData?.get_selected_member_detail?.doa,
  );

  const [documentFile, setDocumentFile] = useState<'' | null>(null);
  const [profilePicDisplay, setProfilePicDisplay] = useState(
    profileData?.get_selected_member_detail?.profile_pic_url,
  );
  const [genderData, setGenderData] = useState(
    profileData?.get_selected_member_detail?.gender,
  );
  const [mobileNumberHide, setMobileNumberHide] = useState(
    profileData?.get_selected_member_detail?.is_mobile_hide,
  );
  const [bloodDoneation, setbloodDoneation] = useState(
    profileData?.get_selected_member_detail?.is_blood_donor,
  );
  const [userName, setUserName] = useState(profileData?.name);
  const [rotaryId, setRotaryId] = useState(
    profileData?.get_selected_member_detail?.rotary_id,
  );
  const [mobileNo, setMobileNo] = useState(profileData?.mobile_no);
  const [emailId, setEmailId] = useState(profileData?.email);
  const [disableButtom, setDisableButtom] = useState(false);

  useEffect(() => {
    if (dateOpen === false) {
      setDateOpen(true);
    }
  }, [dateOpen]);

  const openImagePicker = async () => {
    try {
      const options = {
        mediaType: 'photo',
        includeBase64: false,
        maxHeight: 2000,
        maxWidth: 2000,
      };

      const response = await launchGallery(options as any);
      if (!response.didCancel) {
        const imageUri = response.assets?.[0]?.uri;
        setDocumentFile(imageUri);
        setProfilePicDisplay(imageUri);
      }
    } catch (error) {

      showMessage({
        message: 'Error selecting image',
        
        description: error.message,
        type: 'danger',
      });
    }
  };

  const toggleDatePickerDob = () => {
    setShowDobPicker(!showDobPicker);
  };
  const toggleDatePickerDoa = () => {
    setShowDoaPicker(!showDoaPicker);
  };

  const formatDate = (rawDate: string, type: string) => {
    let date = new Date(rawDate);
    let year = date.getFullYear();
    let month = (date.getMonth() + 1).toString().padStart(2, '0');
    let day = date.getDate().toString().padStart(2, '0');
    if (type === 'display') {
      return `${day}/${month}/${year}`;
    } else {
      return `${year}-${month}-${day}`;
    }
  };

  const onChangeDateDob = (event: any, selectedDate: any) => {
    if (event?.type === 'dismissed') {
      // Android dismissed event
      setShowDobPicker(false);
      return;
    }
    const currentDate = selectedDate || dobDate;
    if (Platform.OS === 'android') {
      setShowDobPicker(false);
    }
    setDobDate(currentDate);
    setDobDateDisplay(formatDate(currentDate, 'display'));
    setDobDateServer(formatDate(currentDate, 'server'));
  };
  const onChangeDateDoa = (event: string, selectedDate: any) => {
    if (event?.type === 'dismissed') {
      // Android dismissed event
      setShowDoaPicker(false);
      return;
    }
    const currentDate = selectedDate || doaDate;
    if (Platform.OS === 'android') {
      setShowDoaPicker(false);
    }
    setDoaDate(currentDate);
    setDoaDateDisplay(formatDate(currentDate, 'display'));
    setDoaDateServer(formatDate(currentDate, 'server'));
  };

  const handleUpdatUserProfile = async (userData: any) => {
    setDisableButtom(true);
    try {
      const document_file = {
        uri: documentFile,
        type: 'image/jpeg',
        name: 'document.jpg',
      };

      let formData = new FormData();
      formData.append('name', userName);
      formData.append('rotary_id', rotaryId);
      formData.append('email', emailId);
      formData.append('mobile_no', mobileNo);
      if (documentFile) {
        formData.append('profile_pic', document_file);
      }
      formData.append('dob', dobDateServer);
      formData.append('doa', doaDateServer);
      formData.append('gender', genderData);
      formData.append('is_mobile_hide', mobileNumberHide);
      formData.append('is_blood_donor', bloodDoneation);

      const { success } = await updateUserDetail(formData);

      if (success) {
        showMessage({
          message: 'Profile Updated Successfully',
          description: '',
          type: 'success',
        });
        setDisableButtom(false);
        toggleModal();
        onAction();
      } else {
        showMessage({
          message: 'Profile Update Failed',
          description: '',
          type: 'danger',
        });
      }
    } finally {
      setDisableButtom(false);
    }
  };

  const onCancelDobDate = () => {
    setShowDobPicker(false); // Close picker without saving
    setDobDateDisplay('');
    setDobDateServer('');
  };

  const onConfirmDobDate = () => {
    setDobDateDisplay(formatDate(dobDate, 'display'));
    setDobDateServer(formatDate(dobDate, 'server'));
    setShowDobPicker(false); // Close picker
  };

  const onCancelDoaDate = () => {
    setShowDoaPicker(false); // Close picker without saving
    setDoaDateDisplay('');
    setDoaDateServer('');
  };

  const onConfirmDoaDate = () => {
    setDoaDateDisplay(formatDate(doaDate, 'display'));
    setDoaDateServer(formatDate(doaDate, 'server'));
    setShowDoaPicker(false); // Close picker
  };

  return (
    <Modal
      isVisible={isModalVisible}
      onRequestClose={toggleModal}
      animationType="slide"
      transparent={true}
      style={{ justifyContent: 'flex-end', margin: 0 }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
        style={{
          backgroundColor: 'white',
          height: '80%',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        }}
      >
        <View
          style={{
            flex: 1,
            paddingHorizontal: 20,
            paddingTop: 25,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              color: 'black',
              alignSelf: 'center',
              marginBottom: 10,
              textDecorationLine: 'underline',
            }}
          >
            Edit Profile
          </Text>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
          >
            {profilePicDisplay ? (
              <Image
                source={{ uri: profilePicDisplay }}
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: 110,
                  justifyContent: 'center',
                  alignContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'center',
                }}
              />
            ) : (
              <Image
                source={require('../../assets/image/icons/profile.jpg')}
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: 110,
                  justifyContent: 'center',
                  alignContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'center',
                }}
              />
            )}
            <Pressable
              onPress={openImagePicker}
              style={{
                width: 40,
                height: 40,
                borderRadius: 100,
                top: '12%',
                right: '34%',
                position: 'absolute',
                justifyContent: 'center',
                alignContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
                backgroundColor: '#fff',
              }}
            >
              <Image
                style={{
                  width: 30,
                  height: 30,
                }}
                source={require('../../assets/image/photo-camera-interface-symbol-for-button.png')}
              />
            </Pressable>
            <Text style={styles.dropdownLabel}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#c0c0c0"
              keyboardType="default"
              autoComplete="off"
              value={userName}
              onChangeText={text => setUserName(text)}
            />
            <Text style={styles.dropdownLabel}>Rotary Id</Text>
            <TextInput
              style={styles.input}
              placeholder="Rotary Id"
              placeholderTextColor="#c0c0c0"
              keyboardType="default"
              autoComplete="off"
              value={rotaryId}
              onChangeText={text => setRotaryId(text)}
            />
            <Text style={styles.dropdownLabel}>Mobile Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Mobile Number"
              keyboardType="number-pad"
              placeholderTextColor="#c0c0c0"
              autoComplete="off"
              value={mobileNo}
              onChangeText={setMobileNo}
              maxLength={10}
            />
            <Text style={styles.dropdownLabel}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              keyboardType="email-address"
              placeholderTextColor="#c0c0c0"
              autoComplete="off"
              value={emailId}
              onChangeText={text => setEmailId(text)}
            />
            <Text style={styles.dropdownLabel}>Date Of Birth</Text>
            <DatePickerComponent
              showPicker={showDobPicker}
              date={dobDate}
              onDateChange={onChangeDateDob}
              togglePicker={toggleDatePickerDob}
              displayValue={dobDateDisplay}
              onCancel={onCancelDobDate}
              onConfirm={onConfirmDobDate}
              placeholder="Date of Birth"
              error={undefined}
              errorMessage="Select Valid Date"
            />
            <Text style={styles.dropdownLabel}>Date Of Anniversary</Text>
            <DatePickerComponent
              showPicker={showDoaPicker}
              date={doaDate}
              onDateChange={onChangeDateDoa}
              togglePicker={toggleDatePickerDoa}
              displayValue={doaDateDisplay}
              onCancel={onCancelDoaDate}
              onConfirm={onConfirmDoaDate}
              placeholder="Date of anniversary"
              error={undefined}
              errorMessage="Select Valid Date"
            />

            <Text style={{ color: '#000', fontWeight: 'bold', marginRight: 5 }}>
              Gender :
            </Text>
            <View
              style={{
                padding: 10,
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <View>
                <View
                  style={{
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                  }}
                >
                  {[
                    { label: 'Male', id: 'Male' },
                    { label: 'Female', id: 'Female' },
                  ].map((item, i) => (
                    <RadioButtons
                      key={item.id}
                      item={item}
                      checked={genderData}
                      setChecked={setGenderData}
                    />
                  ))}
                </View>
              </View>
            </View>

            <Text style={{ color: '#000', fontWeight: 'bold', marginRight: 5 }}>
              Mobile Number Hide :
            </Text>
            <View
              style={{
                padding: 10,
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                }}
              >
                {[
                  { label: 'Yes', id: 1 },
                  { label: 'No', id: 0 },
                ].map((item, i) => (
                  <RadioButtons
                    key={item.id}
                    item={item}
                    checked={mobileNumberHide}
                    setChecked={setMobileNumberHide}
                  />
                ))}
              </View>
            </View>
            <Text style={{ color: '#000', fontWeight: 'bold', marginRight: 4 }}>
              Interested in Blood Donation :
            </Text>
            <View
              style={{
                padding: 10,
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                }}
              >
                {[
                  { label: 'Yes', id: 1 },
                  { label: 'No', id: 0 },
                ].map((item, i) => (
                  <RadioButtons
                    key={item.id}
                    item={item}
                    checked={bloodDoneation}
                    setChecked={setbloodDoneation}
                  />
                ))}
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <TouchableOpacity
                onPress={handleUpdatUserProfile}
                disabled={disableButtom}
                style={{
                  width: '47%',
                  backgroundColor: disableButtom
                    ? '#ccc'
                    : COLORS.primaryBackground,
                  paddingVertical: 10,
                  alignContent: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 15,
                  marginBottom: 30,
                }}
              >
                <Text
                  style={{ color: '#FFF', fontWeight: 'bold', fontSize: 14 }}
                >
                  Update
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  toggleModal();
                }}
                style={{
                  width: '47%',
                  backgroundColor: '#4f4f4f',
                  paddingVertical: 10,
                  alignContent: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 15,
                  marginBottom: 30,
                }}
              >
                <Text
                  style={{ color: '#FFF', fontWeight: 'bold', fontSize: 14 }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default HOFEDITModule;
