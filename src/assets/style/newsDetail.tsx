import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // wrap: {
  //     width: WIDTH,
  //     height: HEIGHT * 0.30,
  // },
  wrapDot: {
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
    flexDirection: 'row',
  },
  dotActive: {
    width: 10,
    height: 10,
    backgroundColor: '#253bfa',
    marginHorizontal: 10,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: '#d3d3d3',
    marginHorizontal: 6,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    marginTop: -30,
    borderColor: '#000',
    borderTopWidth: 1,
  },
  image: {
    flex: 1,
    justifyContent: 'flex-start',
    width: '100%',
    height: 250,
  },
  backButton: {
    position: 'absolute',
    top: 23,
    left: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    height: 30,
    width: 30,
    tintColor: '#fff',
    opacity: 0.5,
  },
  notificationButton: {
    position: 'absolute',
    top: 23,
    right: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    position: 'absolute',
    top: 40,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  shareButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 5,
    padding: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    color: '#777',
    marginBottom: 10,
  },
  content: {
    fontSize: 14,
    color: '#333',
  },
});
export default styles;
