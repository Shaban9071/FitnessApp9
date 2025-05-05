import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { appFonts, appstyle, colour } from "../../services";
import {
  responsiveFont,
  heightPercentageToDP as responsiveHeight,
  widthPercentageToDP as responsiveWidth,
} from "react-native-responsive-hook";

const Moreinfo = ({data}) => {
  

  const Abouts = ({ item }) => (
    <View style={appstyle.AboutsView}>
      <View style={{marginRight:responsiveWidth(1)}}>
      <Text style={appstyle.digitabouts}>{item.id}.</Text>
      </View>
      <Text style={appstyle.textabouts}>{item.text}</Text>
    </View>
  );

  return (
    <View style={{ marginTop: responsiveHeight(3), paddingHorizontal: responsiveWidth(4) }}>
      {data.map((item) => (
        <Abouts key={item.id} item={item} />
      ))}
    </View>
  );
};

 

export default Moreinfo;
