import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { View, StyleSheet } from "react-native";
import React from 'react'


const CardSkeleton = () => {
  return (
    <SkeletonPlaceholder speed={1000}>
      <View style={skeleton.card}>
            {/* Image Section */}
            <View style={skeleton.skeletonImage} />
        {/* Text Content Section */}
        <View style={skeleton.textContainer}>
          <View style={skeleton.skeletonTitle} />
          <View style={skeleton.skeletonParagraph} />
          <View style={skeleton.mdLine} />
          <View style={skeleton.smLine} />
          
        
        </View>
      </View>
    </SkeletonPlaceholder>
  );
};

const skeleton = StyleSheet.create({
  card: {
    marginVertical: 7,
    padding: 15,
    backgroundColor: "#FFF",
    width: "95%",
    alignSelf: "center",
  },
  catagoryContainer: {
    marginBottom: 5,
    position:'absolute',
    top: 30,
    left: 10,
    zIndex:1,
    borderColor:'#e0e0e0',
    borderWidth:1.5
  },
  
  skeletonDate: {
    width: 120,
    height: 20,
    borderRadius: 5,
  },
  skeletonImage: {
    width: "100%",
    height: 150,
    marginBottom: 10,
    borderTopLeftRadius:12,
    borderTopRightRadius:12,
  },
  textContainer: {
    marginTop: 10,
  },
  skeletonTitle: {
    width: "60%",
    height: 20,
    borderRadius: 5,
    marginBottom: 10,
  },
  skeletonParagraph: {
    width: "90%",
    height: 15,
    borderRadius: 5,
    marginTop:5
  },
  mdLine: {
    width: "75%",
    height: 15,
    borderRadius: 5,
    marginTop:3
  },
  smLine: {
    width: "50%",
    height: 15,
    borderRadius: 5,
    marginTop:3
  },
});

export default CardSkeleton;
