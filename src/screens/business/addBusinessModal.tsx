import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Pressable,
  Dimensions,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  Keyboard,
} from 'react-native';
import Modal from 'react-native-modal';
import { MultiSelect } from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { getBusinessCategory } from '../../services';
import { launchGallery } from '../../utils';
import COLORS from '../../constants/color';

const { height: screenHeight } = Dimensions.get('window');

interface AddBusinessModalProps {
  isModalVisible: boolean;
  toggleModal: () => void;
  onAction: (businessData: BusinessData) => Promise<void>;
}

interface BusinessData {
  id: string;
  businessName: string;
  officeAddress: string;
  mobileNumber: string;
  websiteURL: string;
  businessLogo: string | null;
  email: string;
  selectedCategory: string[];
  description: string;
}

interface BusinessCategory {
  id: string;
  name: string;
}
interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}


const AddBusinessModal: React.FC<AddBusinessModalProps> = ({
  isModalVisible,
  toggleModal,
  onAction,
}) => {
  const [officeAddress, setOfficeAddress] = useState<string>('');
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [websiteURL, setWebsiteURL] = useState<string>('');
  const [businessLogo, setBusinessLogo] = useState<string | null>(null);
  const [businessName, setBusinessName] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const [email, setEmail] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [businessCategoryList, setBusinessCategoryList] = useState<BusinessCategory[]>([]);
  const [disableButtom, setDisableButtom] = useState<boolean>(false);

  const [officeAddressError, setOfficeAddressError] = useState<boolean>(false);
  const [mobileNumberError, setMobileNumberError] = useState<boolean>(false);
  const [businessNameError, setBusinessNameError] = useState<boolean>(false);
  const [selectedCategoryError, setSelectedCategoryError] = useState<boolean>(false);
  const [keyboardVisible, setKeyboardVisible] = useState<boolean>(false);
  const [keyboardHeight, setKeyboardHeight] = useState<number>(0);

  const validateInput = () => {
    let isValid = true;
    setOfficeAddressError(false);
    setMobileNumberError(false);
    setBusinessNameError(false);
    setSelectedCategoryError(false);

    if (officeAddress === '') {
      setOfficeAddressError(true);
      isValid = false;
    }
    if (mobileNumber === '') {
      setMobileNumberError(true);
      isValid = false;
    }
    if (businessName === '') {
      setBusinessNameError(true);
      isValid = false;
    }
    if (selectedCategory.length === 0) {
      setSelectedCategoryError(true);
      isValid = false;
    }
    return isValid;
  };

  const pickImage = async () => {
    try {
      const response = await launchGallery({
        mediaType: 'photo',
        quality: 1,
      });

      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.error('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const source = { uri: response.assets[0].uri };
        setBusinessLogo(source.uri || null);
      } else {
        console.error('No assets found in response');
      }
    } catch (error) {
      console.error('Error in launchCameraHandler:', error);
    }
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () =>
      setKeyboardVisible(true)
    );
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () =>
      setKeyboardVisible(false)
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });

    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const addBusiness = async () => {
    setDisableButtom(true);
    const isValid = validateInput();
    if (!isValid) {
      setDisableButtom(false);
      return;
    }
    const businessData: BusinessData = {
      id: '',
      businessName,
      officeAddress,
      mobileNumber,
      websiteURL,
      businessLogo,
      email,
      selectedCategory,
      description,
    };

    try {
      await onAction(businessData);
      setBusinessName('');
      setMobileNumber('');
      setOfficeAddress('');
      setWebsiteURL('');
      setEmail('');
      setDescription('');
      setBusinessLogo(null);
      setSelectedCategory([]);
    } catch (error) {
      console.error('Error adding business:', error);
    } finally {
      setDisableButtom(false);
    }
  };

  const renderItem = (item: BusinessCategory) => {
    return (
      <View style={styles.item}>
        <Text style={styles.selectedTextStyle}>{item.name}</Text>
        <AntDesign style={styles.icon} color="black" name="Safety" size={20} />
      </View>
    );
  };

  const handleBusinessCategoryData = async () => {
  try {
    const response = await getBusinessCategory() as ApiResponse<BusinessCategory[]>;
    if (response.success) {
      const categories: BusinessCategory[] = response.data; // now TypeScript knows it's an array
      setBusinessCategoryList(categories);
    } else {
      console.warn('Failed to fetch categories:', response.message);
    }
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};


  useEffect(() => {
    handleBusinessCategoryData();
  }, []);

  return (
    <Modal
      isVisible={isModalVisible}
      onBackdropPress={() => {
        if (!keyboardVisible) {
          toggleModal();
        } else {
          Keyboard.dismiss();
        }
      }}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      avoidKeyboard={true}
      statusBarTranslucent
      style={styles.modal}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalContent}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
      >
        <Text style={styles.title}>Add Business</Text>
        <ScrollView
          contentContainerStyle={[styles.scrollViewContent, { paddingBottom: keyboardHeight }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {businessLogo ? (
            <Image source={{ uri: businessLogo }} style={styles.logoImage} />
          ) : (
            <Image
              source={require('../../assets/image/icons/profile.jpg')}
              style={styles.logoImage}
            />
          )}
          <Pressable onPress={pickImage} style={styles.pickImageButton}>
            <Image
              style={styles.cameraIcon}
              source={require('../../assets/image/photo-camera-interface-symbol-for-button.png')}
            />
          </Pressable>

          <Text style={styles.dropdownLabel}>Business Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Business Name"
            placeholderTextColor="#c0c0c0"
            keyboardType="default"
            autoComplete="off"
            value={businessName}
            onChangeText={setBusinessName}
          />
          {businessNameError && (
            <Text style={styles.error}>Business Name is required</Text>
          )}

          <Text style={styles.label}>Office Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Office Address"
            placeholderTextColor="#c0c0c0"
            value={officeAddress}
            onChangeText={setOfficeAddress}
            multiline
          />
          {officeAddressError && (
            <Text style={styles.error}>Office Address is required</Text>
          )}

          <Text style={styles.label}>Mobile Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Mobile Number"
            placeholderTextColor="#c0c0c0"
            keyboardType="phone-pad"
            value={mobileNumber}
            onChangeText={setMobileNumber}
            maxLength={10}
          />
          {mobileNumberError && (
            <Text style={styles.error}>Mobile Number is required</Text>
          )}

          <Text style={styles.label}>Website URL</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Website URL"
            placeholderTextColor="#c0c0c0"
            keyboardType="url"
            value={websiteURL}
            onChangeText={setWebsiteURL}
            autoCapitalize="none"
          />

          <Text style={styles.dropdownLabel}>Email</Text>
          <TextInput
            style={[styles.input, { backgroundColor: '#f2f2f2' }]}
            placeholder="Email"
            keyboardType="email-address"
            placeholderTextColor="#c0c0c0"
            autoComplete="off"
            value={email}
            onChangeText={setEmail}
          />

          <View style={styles.dropdownWrapper}>
            <Text style={styles.dropdownLabel}>Business Category</Text>
            <MultiSelect
              style={styles.dropdown}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              itemTextStyle={styles.itemTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={businessCategoryList}
              labelField="name"
              valueField="id"
              placeholder="Select category"
              value={selectedCategory}
              search
              searchPlaceholder="Search..."
              onChange={setSelectedCategory}
              renderLeftIcon={() => (
                <AntDesign style={styles.icon} color="black" name="Safety" size={20} />
              )}
              renderItem={renderItem}
              renderSelectedItem={(item, unSelect) => (
                <TouchableOpacity onPress={() => unSelect && unSelect(item)}>
                  <View style={styles.selectedStyle}>
                    <Text style={styles.textSelectedStyle}>{item.name}</Text>
                    <AntDesign color="white" name="delete" size={14} />
                  </View>
                </TouchableOpacity>
              )}
              flatListProps={{
                nestedScrollEnabled: true,
              }}
            />
            {selectedCategoryError && (
              <Text style={styles.error}>Business Category is required</Text>
            )}
          </View>

          <Text style={styles.dropdownLabel}>Company Description</Text>
          <TextInput
            style={styles.descriptionInput}
            placeholder="Description"
            keyboardType="default"
            placeholderTextColor="#c0c0c0"
            autoComplete="off"
            value={description}
            multiline
            onChangeText={setDescription}
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={addBusiness}
              disabled={disableButtom}
              style={[
                styles.saveButton,
                { backgroundColor: disableButtom ? '#ccc' : COLORS.primaryBackground },
              ]}
            >
              <Text style={styles.buttonText}>Add</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleModal} style={styles.cancelButton}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default AddBusinessModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContent: {
    flex:1,
     maxHeight: '80%', 
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  scrollViewContent: {
    flexGrow: 1,
    
  },
  title: {
    fontSize: 18,
    color: 'black',
    alignSelf: 'center',
    marginBottom: 20,
  },
  logoImage: {
    width: 140,
    height: 140,
    borderRadius: 110,
    alignSelf: 'center',
  },
  pickImageButton: {
    width: 40,
    height: 40,
    borderRadius: 100,
    top: '12%',
    right: '34%',
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  cameraIcon: {
    width: 30,
    height: 30,
  },
  dropdownLabel: {
    color: 'grey',
    fontSize: 14,
    marginBottom: 5,
    marginLeft: 5,
  },
  input: {
    borderRadius: 10,
    paddingVertical: 10,
    marginBottom: 10,
    paddingHorizontal: 20,
    backgroundColor: '#f2f2f2',
    color: '#000',
  },
  descriptionInput: {
    backgroundColor: '#f2f2f2',
    height: 100,
    textAlignVertical: 'top',
    padding: 10,
    color: '#000',
    marginBottom: 10,
    borderRadius: 10,
  },
  label: {
    color: 'grey',
    fontSize: 14,
    marginLeft: 5,
  },
  dropdownWrapper: {
    marginVertical: 10,
  },
  dropdown: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#f2f2f2',
    borderColor: '#00000000',
  },
  placeholderStyle: {
    fontSize: 13,
    color: '#000',
  },
  itemTextStyle: {
    color: '#000',
  },
  selectedTextStyle: {
    fontSize: 13,
    color: '#000',
  },
  iconStyle: {
    width: 15,
    height: 15,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  icon: {
    marginRight: 5,
  },
  item: {
    padding: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: COLORS.primaryBackground,
    shadowColor: '#000',
    marginTop: 8,
    marginRight: 12,
    paddingHorizontal: 8,
    paddingVertical: 5,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  textSelectedStyle: {
    marginRight: 5,
    fontSize: 13,
    color: 'white',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // paddingBottom: 20,
  },
  saveButton: {
    width: '47%',
    paddingVertical: 10,
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    marginVertical: 10,
    marginBottom: 30,
  },
  cancelButton: {
    width: '47%',
    backgroundColor: '#4f4f4f',
    paddingVertical: 10,
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    marginVertical: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  error: {
    color: 'red',
    fontSize: 12,
    marginLeft: 5,
  },
});

// export default AddBusinessModal;
