import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

type MemberCardProps = {
  data: any;
  type: 'Bod' | 'Member';
};
const MemberCard: React.FC<MemberCardProps> = ({ data, type }) => {
  const navigation = useNavigation();
  const isBod = type === 'Bod';

  const name = isBod ? data?.name : data?.get_selected_user?.name;
  const mobile = isBod ? data?.mobile_no : data?.get_selected_user?.mobile_no;
  const email = isBod ? data?.email : data?.get_selected_user?.email;
  const bodPost = isBod ? data?.bod_post : data?.get_selected_bod_post?.name;
  const profilePicUrl = data?.profile_pic_url;
  const rotaryId = isBod ? data?.rotary_id : null;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={{ flex: 1 }}
      onPress={() =>
        navigation.navigate('MemberProfile', {
          userId: data?.user_id,
        })
      }
    >
      <View
        style={[styles.card, type === 'Bod' && { alignItems: 'flex-start' }]}
      >
        {profilePicUrl ? (
          <Image style={styles.profileImage} source={{ uri: profilePicUrl }} />
        ) : (
          <Image
            style={styles.defaultProfileImage}
            source={require('../../assets/image/profile.jpg')}
          />
        )}
        <View style={[styles.cardContent, type === 'Bod' && { gap: 6 }]}>
          <Text style={[styles.name, type === 'Bod' && { marginTop: 7 }]}>
            {name}
          </Text>

          <View style={styles.infoRow}>
            <View style={styles.row}>
              <Image
                style={styles.icon}
                source={require('../../assets/image/Icon-feather-user.png')}
              />
              <Text style={styles.shortDesc} numberOfLines={1}>
                {mobile || '-'}
              </Text>
            </View>
            {isBod && data?.rotary_id !== null && (
              <View style={styles.addressRow}>
                <Image
                  style={styles.icon}
                  source={require('../../assets/image/icons/rotaryIcon.png')}
                />
                <Text style={styles.shortDesc} numberOfLines={1}>
                  {rotaryId || '—'}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.addressRow}>
            <Image
              style={styles.mapPinIcon}
              source={require('../../assets/image/icons/email.png')}
            />
            <Text style={styles.address} numberOfLines={1}>
              {email || 'N/A'}
            </Text>
          </View>

          {isBod && (
            <View style={styles.addressRow}>
              <Image
                style={styles.icon}
                source={require('../../assets/image/icons/businessmen.png')}
              />
              <Text style={styles.shortDesc} numberOfLines={1}>
                {bodPost || '—'}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
  },
  profileImage: {
    width: 74,
    height: 74,
    borderRadius: 10,
  },
  defaultProfileImage: {
    width: 66,
    height: 66,
    borderRadius: 10,
  },
  cardContent: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'center',
    gap: 10,
  },
  name: {
    fontSize: 17,
    color: '#363636',
    fontWeight: 'bold',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
  },
  row: {
    flexDirection: 'row',
    marginRight: 10,
    alignItems: 'center',
  },
  icon: {
    width: 12,
    height: 12,
    marginRight: 5,
  },
  shortDesc: {
    color: 'grey',
    fontSize: 12,
    fontWeight: '400',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapPinIcon: {
    width: 12,
    height: 12,
    marginRight: 5,
  },
  address: {
    color: '#004444',
    fontSize: 12,
    fontWeight: '400',
    flex: 1,
  },
});

export default MemberCard;
