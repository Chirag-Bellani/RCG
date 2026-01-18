import React from 'react';
import {
  Modal,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign'; // Ensure you have AntDesign installed

const WIDTH = Dimensions.get('window').width;
const HEIGHT = Dimensions.get('window').height;
type ImageModalProps = {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;  
  imageArr?: string[];
  isHorizontalScroll?: boolean;
  closeButtonColor?: string;
  closeButtonSize?: number; 
  closeButtonPosition?: { top?: number; bottom?: number; left?: number; right?: number };
  modalStyle?: object;
  scrollStyle?: object;
};
const ImageModal: React.FC<ImageModalProps> = ({
  modalVisible,
  setModalVisible,
  imageArr = [],
  isHorizontalScroll = true, // Default to horizontal scrolling
  closeButtonColor = '#fff',
  closeButtonSize = 26,
  closeButtonPosition = { top: 20, right: 20 }, // Positioning of the close button
  modalStyle = {},
  scrollStyle = {},
}) => {
  return (
    <Modal
      visible={modalVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setModalVisible(false)}
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.9)' }}>
        <View style={[styles.modalBackground, modalStyle]}>
          <ScrollView
            horizontal={isHorizontalScroll}
            pagingEnabled
            style={[styles.modalScroll, scrollStyle]}
          >
            {imageArr.map((imageUri, index) => (
              <Image
                key={imageUri.toString() + index}
                source={{ uri: imageUri }}
                style={styles.fullscreenImage}
              />
            ))}
          </ScrollView>
          <TouchableOpacity
            style={[styles.closeButton, closeButtonPosition]}
            onPress={() => setModalVisible(false)}
          >
            <AntDesign
              color={closeButtonColor}
              size={closeButtonSize}
              name={'close'}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalScroll: {
    flex: 1,
    width: '100%',
  },
  fullscreenImage: {
    width: WIDTH,
    height: HEIGHT,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    zIndex: 10,
  },
});

export default ImageModal;
