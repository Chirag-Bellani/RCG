import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';

const FamilyModule = () => {
  const dummyList = [
    { id: 'user-1' },
    { id: 'user-2' },
    { id: 'user-3' },
    { id: 'user-4' },
    { id: 'user-5' },
    { id: 'user-6' },
    { id: 'user-7' },
  ];
  return (
    <View
      style={{
        marginTop: 20,
        height: '55%',
        position: 'relative',
      }}
    >
      <ScrollView style={{ marginTop: 0 }}>
        {dummyList.map((data, i) => (
          <View
            key={data.id}
            style={{
              elevation: 10,
              shadowColor: '#00000060',
              marginHorizontal: 20,
              backgroundColor: '#FFF',
              borderRadius: 10,
              width: '90%',
              marginVertical: 5,
              marginTop: 0,
              height: 146,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                padding: 15,
                paddingBottom: 5,
              }}
            >
              <Image
                style={{ width: 74, height: 74, borderRadius: 10 }}
                source={require('../../assets/imageView.png')}
              />
              <View
                style={{
                  height: '100%',
                  width: '100%',
                  marginHorizontal: 10,
                }}
              >
                <Text
                  style={{ fontSize: 17, color: '#363636', fontWeight: 'bold' }}
                >
                  Badal Goswami
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    marginBottom: 7,
                  }}
                >
                  <View
                    style={{
                      width: '33%',
                      flexDirection: 'row',
                      alignContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Image
                      style={{ width: 11, height: 12, marginRight: 5 }}
                      source={require('../../assets/Icon-feather-user.png')}
                    />
                    <Text
                      style={{
                        color: '#444444',
                        fontSize: 12,
                        fontWeight: '500',
                      }}
                      numberOfLines={1}
                    >
                      27/29/1992
                    </Text>
                  </View>
                  <View
                    style={{
                      width: '36%',
                      flexDirection: 'row',
                      alignContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Image
                      style={{ width: 11, height: 12, marginRight: 5 }}
                      source={require('../../assets/Icon-feather-home.png')}
                    />
                    <Text
                      style={{
                        color: '#444444',
                        fontSize: 12,
                        fontWeight: '500',
                      }}
                      numberOfLines={1}
                    >
                      Jamnagar
                    </Text>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignContent: 'center',
                    alignItems: 'center',
                    //   alignSelf: 'center',
                  }}
                >
                  <Image
                    style={{ width: 11, height: 12, marginRight: 10 }}
                    source={require('../../assets/Icon-feather-shopping-bag.png')}
                  />
                  <Text
                    style={{
                      color: '#444444',
                      fontSize: 12,
                      fontWeight: '400',
                    }}
                    numberOfLines={2}
                  >
                    Business
                  </Text>
                </View>
              </View>
            </View>
            <View
              style={{
                height: 40,
                marginTop: 12,
                width: '100%',
                borderTopColor: '#70707017',
                borderTopWidth: 1,
                position: 'relative',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
              }}
            ></View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default FamilyModule;
