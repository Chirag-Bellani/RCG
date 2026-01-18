import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Linking,
  Dimensions,
} from 'react-native';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import RenderHtml from 'react-native-render-html';
import COLORS from '../../constants/color';

import { AppStackScreenProps } from '../../navigation/navigationType';

const BusinessDetails : React.FC<AppStackScreenProps<'BusinessDetails'>> = ({route}) => {
  const WIDTH = Dimensions.get('window').width;
  const {business} = route.params;
  const source = {
    html: `${business.description}`,
  };
  const tagsStyles = {
    body: {
      fontSize: 14,
      color: '#777',
      marginTop: 5,
    },
    p: {
      fontSize: 14,
      color: '#777',
      marginTop: 5,
    },
  };
  const defaultTextProps = {
    style: {
      fontSize: 14,
      color: '#777',
    },
  };

  const openWebsite = (url: string) => {
    // Add https:// if the URL doesn't start with http:// or https://
    const fullUrl = url.startsWith('http') ? url : `https://${url}`;
    Linking.openURL(fullUrl).catch(err =>
      console.error("Couldn't load page", err),
    );
  };

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Image source={{uri: business.image_url}} style={styles.logo} />
            <View style={styles.headerTextContainer}>
              <Text style={styles.companyName}>{business.bussiness_title}</Text>
              <Text style={styles.location}>{business.address}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contact Information</Text>
            <View style={styles.infoItem}>
              <MaterialIcon
                name="phone"
                size={24}
                color={COLORS.primaryBackground}
              />
              <Text style={styles.infoText}>{business.contact_no}</Text>
            </View>
            <View style={styles.infoItem}>
              <MaterialIcon
                name="email"
                size={24}
                color={COLORS.primaryBackground}
              />
              <Text style={styles.infoText}>{business.contact_email}</Text>
            </View>
            <TouchableOpacity
              style={styles.infoItem}
              onPress={() => openWebsite(business.website)}>
              <MaterialIcon
                name="public"
                size={24}
                color={COLORS.primaryBackground}
              />
              <Text style={[styles.infoText, styles.linkText]}>
                {business.website}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Works</Text>
            <FlatList
              data={business.get_selected_bussiness_detail_categories_direct}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item}) => (
                <View style={styles.attendee}>
                  <Text style={styles.attendeeName}>{item.name}</Text>
                </View>
              )}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About Company</Text>
            <RenderHtml
              contentWidth={WIDTH}
              source={source}
              tagsStyles={tagsStyles}
              defaultTextProps={defaultTextProps}
            />
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: COLORS.primaryBackground,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginVertical: 10,
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  companyName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  location: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    backgroundColor: '#f2f5f6',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  linkText: {
    color: '#1e90ff', // Blue color to indicate a link
    textDecorationLine: 'underline',
  },
  attendee: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
    borderRadius: 15,
  },
  attendeeName: {
    fontSize: 16,
    color: '#555',
  },
});

export default BusinessDetails;
