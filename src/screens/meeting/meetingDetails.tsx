import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Dimensions,
  Image,
  Pressable,
  ImageBackground,
} from 'react-native';
import RenderHtml from 'react-native-render-html';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign'; // Ensure you have AntDesign installed
import FastImage from 'react-native-fast-image';
import ImageModal from '../../components/modalComponent/imageMoadl';
import COLORS from '../../constants/color';

const WIDTH = Dimensions.get('window').width;
const HEIGHT = Dimensions.get('window').height;

import { AppStackScreenProps } from '../../navigation/navigationType';

const MeetingDetailScreen: React.FC<AppStackScreenProps<'MeetingDetails'>> = ({
  route,
}) => {
  const {
    title,
    meeting_date_dmy,
    meeting_time,
    location,
    type,
    meeting_agenda,
    meeting_minute,
    get_selected_meeting_member_users,
  } = route.params.meeting;

  const [imgActive, setImgActive] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const meetingImageArr = route.params.meeting.get_meeting_images;

  const source = { html: meeting_agenda };
  const meetingMinutes = { html: meeting_minute };

  const tagsStyles = {
    body: {
      fontSize: 14,
      color: '#333',
      lineHeight: 20,
    },
    p: {
      fontSize: 14,
      color: '#333',
      marginBottom: 10,
    },
  };

  const defaultTextProps = {
    style: {
      fontSize: 14,
      color: '#333',
    },
  };

  // Handle modal show event to ensure ScrollView re-renders properly
  const handleModalShow = () => {
    // This function is called when the modal is shown
    // You can add any additional logic here if needed
  };

  const handleImagePress = () => {
    setImageModalVisible(true);
  };

  const onChange = nativeEvent => {
    if (nativeEvent) {
      const slide = Math.ceil(
        nativeEvent.contentOffset.x / nativeEvent.layoutMeasurement.width,
      );
      if (slide != imgActive) {
        setImgActive(slide);
      }
    }
  };

  return (
    <View style={styles.screenContainer}>
      {/* Hero Image Section */}
      <View style={styles.imageContainer}>
        <ScrollView
          onScroll={({ nativeEvent }) => {
            onChange(nativeEvent);
          }}
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          horizontal
          style={[styles.wrap]}
        >
          {meetingImageArr.length > 0 ? (
            meetingImageArr.map((imageUrl, index) => (
              <Pressable
                key={imageUrl.id}
                onPress={() => handleImagePress(index)}
              >
                <ImageBackground
                  source={require('../../assets/image/General-group-DP.jpg')}
                  style={styles.heroImage}
                  blurRadius={5}
                  resizeMode="cover"
                >
                  <FastImage
                    style={styles.mainImage}
                    source={{
                      uri: imageUrl.image_url,
                      priority: FastImage.priority.normal,
                    }}
                    resizeMode={FastImage.resizeMode.cover}
                  />
                </ImageBackground>
              </Pressable>
            ))
          ) : (
            <View style={styles.heroImage}>
              <FastImage
                style={styles.mainImage}
                source={require('../../assets/image/General-group-DP.jpg')}
                resizeMode={FastImage.resizeMode.cover}
              />
            </View>
          )}
        </ScrollView>
      </View>

      {/* Content Section */}
      <View style={styles.contentContainer}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerSection}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{type}</Text>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <Icon
                  name="calendar-today"
                  size={24}
                  color={COLORS.primaryBackground}
                />
                <Text style={styles.detailTitle}>Meeting Date</Text>
                <Text style={styles.detailText}>{meeting_date_dmy}</Text>
              </View>
              <View style={styles.detailItem}>
                <Icon
                  name="access-time"
                  size={24}
                  color={COLORS.primaryBackground}
                />
                <Text style={styles.detailTitle}>Meeting Time</Text>
                <Text style={styles.detailText}>{meeting_time}</Text>
              </View>
              <View style={styles.detailItem}>
                <Icon
                  name="location-on"
                  size={24}
                  color={COLORS.primaryBackground}
                />
                <Text style={styles.detailTitle}>Location</Text>
                <Text style={styles.detailText}>{location}</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Agenda</Text>
            <View style={styles.card}>
              <RenderHtml
                contentWidth={WIDTH - 40}
                source={source}
                tagsStyles={tagsStyles}
                defaultTextProps={defaultTextProps}
              />
            </View>
          </View>

          {route.params.status === 'Completed' && (
            <View style={[styles.section, { marginTop: 10 }]}>
              <Text style={styles.sectionTitle}>Minutes</Text>
              <View style={[styles.card]}>
                <RenderHtml
                  contentWidth={WIDTH - 40}
                  source={meetingMinutes}
                  tagsStyles={tagsStyles}
                  defaultTextProps={defaultTextProps}
                />
              </View>
            </View>
          )}

          {route.params.status === 'Completed' &&
            get_selected_meeting_member_users &&
            get_selected_meeting_member_users.length > 0 && (
              <View style={[styles.section, { marginTop: 10 }]}>
                <View style={styles.attendeesHeader}>
                  <Text style={styles.sectionTitle}>Attendees</Text>
                  <TouchableOpacity onPress={() => setModalVisible(true)}>
                    <Text style={styles.seeAllText}>See all &gt;</Text>
                  </TouchableOpacity>
                </View>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.attendeesWrapper}
                  style={{ flexGrow: 1 }}
                >
                  {get_selected_meeting_member_users.map((item, index) => (
                    <View key={item.id} style={styles.attendeeCard}>
                      {item.profile_image_url !== '' ? (
                        <Image
                          style={styles.attendeeImage}
                          source={{ uri: item.profile_image_url }}
                        />
                      ) : (
                        <Image
                          style={styles.attendeeImage}
                          source={require('../../assets/image/profile.jpg')}
                        />
                      )}
                    </View>
                  ))}
                </ScrollView>
              </View>
            )}
        </ScrollView>
      </View>

      {/* Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
        onShow={handleModalShow} // Use onShow to handle any updates needed
      >
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text style={styles.modalTitle}>All Attendees</Text>
                  <TouchableOpacity
                    style={[styles.closeButton]}
                    onPress={() => setModalVisible(false)}
                  >
                    <AntDesign color={'#000'} size={25} name={'close'} />
                  </TouchableOpacity>
                </View>
                <ScrollView
                  contentContainerStyle={styles.modalAttendeesWrapper}
                  style={styles.scrollView}
                >
                  {get_selected_meeting_member_users.map((item, index) => (
                    <View key={item.id} style={styles.modalAttendeeCard}>
                      <Image
                        style={styles.modalAttendeeImage}
                        source={
                          item.profile_image_url
                            ? { uri: item.profile_image_url }
                            : require('../../assets/image/profile.jpg')
                        }
                      />
                      <Text style={styles.modalAttendeeName}>{item.name}</Text>
                    </View>
                  ))}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      <ImageModal
        modalVisible={imageModalVisible}
        setModalVisible={setImageModalVisible}
        imageArr={meetingImageArr.map(item => item.image_url)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageContainer: {
    height: HEIGHT * 0.3,
    backgroundColor: COLORS.primaryBackground,
  },
  heroImage: {
    width: WIDTH,
    height: '100%',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    marginTop: -30,
  },
  scrollContainer: {
    backgroundColor: '#fff',
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: '20%',
  },
  headerSection: {
    // marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  detailItem: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
  },
  detailTitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    marginBottom: 4,
  },
  detailText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
  },
  section: {
    // margin: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#f2f5f6',
    borderRadius: 10,
    padding: 15,
    // borderWidth: 1,
    // borderColor: '#ddd',
  },
  attendeesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAllText: {
    color: '#007BFF',
    fontWeight: 'bold',
  },
  attendeesWrapper: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    paddingVertical: 10,
  },
  attendeeCard: {
    marginHorizontal: 10,
    flexDirection: 'row',
    marginBottom: 10,
  },
  attendeeImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  attendeeName: {
    fontSize: 9,
    marginTop: 5,
    color: '#333',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    maxHeight: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    justifyContent: 'flex-start', // Align content at the top
  },
  scrollView: {
    width: '100%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  modalAttendeesWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  modalAttendeeCard: {
    alignItems: 'center',
    width: '30%',
    maxHeight: '80%',
    marginVertical: 10,
  },
  modalAttendeeImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  modalAttendeeName: {
    fontSize: 12,
    marginTop: 5,
    color: '#333',
    textAlign: 'center',
  },
  closeButton: {
    borderRadius: 5,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default MeetingDetailScreen;
