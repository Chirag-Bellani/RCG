import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Linking,
} from 'react-native';
import RenderHtml from 'react-native-render-html';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ImageModal from '../../components/modalComponent/imageMoadl';
import COLORS from '../../constants/color';

const WIDTH = Dimensions.get('window').width;
const HEIGHT = Dimensions.get('window').height;

import { AppStackScreenProps } from '../../navigation/navigationType';

const ExchangeDetailsPage: React.FC<
  AppStackScreenProps<'ExchangeDetailPage'>
> = ({ route }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [currentImage, setCurrentImage] = useState<string | null>(null);

  const openWebsite = (url: string) => {
    Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
  };

  const handleImagePress = (imageUrl: null) => {
    setCurrentImage(imageUrl);
    setModalVisible(true);
  };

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
  const source = {
    html: route.params.data.description,
  };

  return (
    <View style={styles.screenContainer}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => handleImagePress(route.params.data.header_image_url)}
        >
          <Image
            source={{ uri: route.params.data.header_image_url }}
            style={styles.image}
          />
          <Text style={styles.subtitle}>{route.params.data.title}</Text>
          <View style={styles.detailRow}>
            <Icon
              name="calendar-today"
              size={20}
              color={COLORS.primaryBackground}
            />
            <Text style={styles.detailText}>
              {route.params.data.exchange_program_date}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <View style={styles.detailRow}>
              <Image
                source={require('../../assets/image/icons/district.png')}
                style={{ width: 20, height: 20 }}
              />
              <Text style={styles.detailText}>
                {route.params.data.district}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Icon
                name="location-on"
                size={20}
                color={COLORS.primaryBackground}
              />
              <Text style={styles.detailText}>{route.params.data.state}</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <View style={styles.card}>
              <RenderHtml
                contentWidth={WIDTH - 40}
                source={source}
                tagsStyles={tagsStyles}
                defaultTextProps={defaultTextProps}
              />
            </View>
          </View>

          <View style={[styles.section, { marginTop: 10 }]}>
            <View style={[styles.card, { backgroundColor: '#f2f5f6' }]}>
              <Text style={styles.detailText}>
                Last Date Of Apply : {route.params.data.last_date_of_apply_dmy}{' '}
              </Text>
              <Text
                style={[styles.detailText, { marginBottom: 10, marginTop: 10 }]}
              >
                Form Link
              </Text>
              <TouchableOpacity
                style={styles.infoItem}
                onPress={() => openWebsite(route.params.data.form_link)}
              >
                <Text style={[styles.infoText, styles.linkText]}>
                  {route.params.data.form_link}{' '}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
      <ImageModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        imageArr={(currentImage ? [currentImage] : []) as any} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  image: {
    width: '100%',
    height: 200,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  infoText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  linkText: {
    color: '#1e90ff',
    textDecorationLine: 'underline',
  },
  scrollContainer: {
    backgroundColor: '#fff',
  },
  subtitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  detailText: {
    marginLeft: 5,
    marginRight: 15,
    color: '#333',
  },
  section: {
    margin: 20,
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
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalScroll: {
    flex: 1,
  },
  fullscreenImage: {
    width: WIDTH,
    height: HEIGHT,
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    bottom: 50,
    alignSelf: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 10,
    borderRadius: 5,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
  },
});

export default ExchangeDetailsPage;
