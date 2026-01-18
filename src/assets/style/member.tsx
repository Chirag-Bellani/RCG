import { StyleSheet } from 'react-native';
import COLORS from '../../constants/color';

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primaryBackground,
    flex: 1,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  loadingIndicator: {
    alignSelf: 'center',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  noDataText: {
    color: COLORS.primaryBackground,
    alignSelf: 'center',
  },
  scrollView: {
    marginTop: 20,
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#FFF',
    height: 104,
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    marginVertical: 5,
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
    height: '100%',
    width: '100%',
    marginHorizontal: 10,
  },
  name: {
    fontSize: 17,
    color: '#363636',
    fontWeight: 'bold',
  },
  infoRow: {
    height: 30,
    flexDirection: 'row',
    marginBottom: 7,
    alignItems: 'center',
  },
  icon: {
    width: 11,
    height: 12,
    marginRight: 5,
  },
  shortDesc: {
    color: 'grey',
    fontSize: 12,
    fontWeight: '400',
  },
  addressRow: {
    height: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapPinIcon: {
    width: 11,
    height: 13,
    marginRight: 10,
    marginTop: -20,
  },
  address: {
    color: '#004444',
    width: '60%',
    height: 40,
    fontSize: 11,
    fontWeight: '400',
  },
  input: {
    height: 50,
    margin: 12,
    backgroundColor: '#FC970019',
    borderRadius: 14,
    padding: 10,
    borderColor: '#FC9700',
    borderWidth: 1,
    paddingLeft: 10,
    color: '#000',
  },
  tabContainer: {
    paddingVertical: 10,
  },
  tabScroll: {
    paddingHorizontal: 10,
  },
  tabItem: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 6,
    borderRadius: 20,
    backgroundColor: '#eee',
  },
  tabItemActive: {
    backgroundColor: '#fc9700',
  },
  tabItemText: {
    color: '#444',
    fontSize: 14,
  },
  tabItemTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
export default styles;
