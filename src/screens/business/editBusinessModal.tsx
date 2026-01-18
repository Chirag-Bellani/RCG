import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Pressable,
} from 'react-native';
import Modal from 'react-native-modal';
import {MultiSelect} from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {getBusinessCategory} from '../../services';
import {launchGallery} from '../../utils';
import COLORS from '../../constants/color';

 interface EditBusinessModalProps {
  isBusinessModalVisible: boolean;
  toggleBusinessModal: () => void;
  business: any;
  onBusinessUpdate: (businessData: any) => void;
}

const EditBusinessModal = ({
  isBusinessModalVisible,
  toggleBusinessModal,
  business,
  onBusinessUpdate,
}: EditBusinessModalProps) => {
  const [officeAddress, setOfficeAddress] = useState(business.address);
  const [mobileNumber, setMobileNumber] = useState(business.contact_no);
  const [websiteURL, setWebsiteURL] = useState(business.website);
  const [email, setEmail] = useState(business.contact_email);
  const [description, setDescription] = useState('');
  const [businessLogo, setBusinessLogo] = useState(business.image_url);
  const [businessName, setBusinessName] = useState(business.bussiness_title);
  const [selectedCategory, setSelectedCategory] = useState(
    business.get_selected_bussiness_detail_categories_direct.map(
      (item: any) => item.id,
    ),
  );

  const [businessCategoryList, setBusinessCategoryList] = useState<BusinessCategory[]>([]);
  const [disableButtom, setDisableButtom] = useState(false);

  useEffect(() => {
    setOfficeAddress(business.address);
    setMobileNumber(business.contact_no);
    setWebsiteURL(business.website);
    setBusinessLogo(business.image_url);
    setBusinessName(business.bussiness_title);
    setDescription(business.description);
    setEmail(business.contact_email);
    setSelectedCategory(
      business.get_selected_bussiness_detail_categories_direct.map(
        (item:any) => item.id,
      ),
    );
  }, [business]);

  interface BusinessCategory {
    id: string | number;
    name: string;
  }

  const renderItem = (item: BusinessCategory) => {
    return (
      <View style={styles.item}>
        <Text style={styles.selectedTextStyle}>{item.name}</Text>
        <AntDesign style={styles.icon} color="black" name="Safety" size={20} />
      </View>
    );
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
        console.log('ImagePicker Response: ', response);
        const source = {uri: response.assets[0].uri};
        setBusinessLogo(source.uri);
      }
    } catch (error) {
      console.error('Error in launchCameraHandler:', error);
    }
  };

  const handleBusinessCategoryData = async () => {
    const response = await getBusinessCategory();
    if (response && response.data) {
      setBusinessCategoryList(response.data as BusinessCategory[]);
    }
  };
  useEffect(() => {
    handleBusinessCategoryData();
  }, []);

  const handleBusinessUpdate = async () => {
    setDisableButtom(true);
    const businessData = {
      id: business.id,
      businessName: businessName,
      officeAddress: officeAddress,
      mobileNumber: mobileNumber,
      websiteURL: websiteURL,
      selectedCategory: selectedCategory,
      businessLogo: businessLogo,
      description: description,
      email: email,
    };

    try {
      onBusinessUpdate(businessData); // Wait for API response
      // toggleBusinessModal(); // Close modal only after successful update
    } catch (error) {
      console.error('Error updating business:', error);
      // Handle error if needed
    }
    finally{
      setDisableButtom(false)
    }
  };

  return (
    <Modal
      isVisible={isBusinessModalVisible}
      onBackdropPress={toggleBusinessModal}
       animationIn="slideInUp"
      animationOut="slideOutDown"
        avoidKeyboard={true}
        statusBarTranslucent
      style={styles.modal}>
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Edit Business Details</Text>
        <ScrollView
          contentContainerStyle={styles.scrollView}
          showsVerticalScrollIndicator={false}>
          {businessLogo ? (
            <Image source={{uri: businessLogo}} style={styles.logo} />
          ) : (
            <Image
              source={require('../../assets/image/icons/profile.jpg')}
              style={styles.logo}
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
            placeholder="Business Name"
            placeholderTextColor="#c0c0c0"
            value={businessName}
            onChangeText={setBusinessName}
          />
          <Text style={styles.dropdownLabel}>Mobile No</Text>
          <TextInput
            style={styles.input}
            placeholder="Mobile Number"
            keyboardType="number-pad"
            placeholderTextColor="#c0c0c0"
            value={mobileNumber}
            onChangeText={setMobileNumber}
            maxLength={10}
          />
          <Text style={styles.dropdownLabel}>Office Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Office Address"
            placeholderTextColor="#c0c0c0"
            value={officeAddress}
            onChangeText={setOfficeAddress}
            multiline={true}
          />
          <Text style={styles.dropdownLabel}>Website</Text>
          <TextInput
            style={styles.input}
            placeholder="Website URL"
            placeholderTextColor="#c0c0c0"
            value={websiteURL}
            onChangeText={setWebsiteURL}
          />
          <Text style={styles.dropdownLabel}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#c0c0c0"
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
              onChange={item => {
                setSelectedCategory(item);
              }}
              renderLeftIcon={() => (
                <AntDesign
                  style={styles.icon}
                  color="black"
                  name="Safety"
                  size={20}
                />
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
                nestedScrollEnabled: true, // Allow nested scrolling
              }}
            />
          </View>
          <Text style={styles.dropdownLabel}>Company Description</Text>
          <TextInput
            style={styles.descriptionInput}
            placeholder="Description"
            placeholderTextColor="#c0c0c0"
            value={description}
            onChangeText={setDescription}
            multiline={true}
          />
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={handleBusinessUpdate}
              disabled={disableButtom}
              style={[
                styles.saveButton,
                {
                  backgroundColor: disableButtom
                    ? '#ccc'
                    : COLORS.primaryBackground,
                },
              ]}>
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={toggleBusinessModal}
              style={styles.cancelButton}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContent: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 10, // Reduced space for buttons
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%', // Ensure the modal does not exceed the screen height
    flex: 1,
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontSize: 18,
    color: 'black',
    alignSelf: 'center',
    marginBottom: 10,
  },
  scrollView: {
    paddingBottom: 60, // Reduced space for buttons
  },
  logo: {
    width: 140,
    height: 140,
    borderRadius: 110,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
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
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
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
  dropdownWrapper: {
    marginVertical: 10,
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
    borderRadius: 10,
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
  itemTextStyle: {
    color: '#000',
  },
});

export default EditBusinessModal;
