import React from "react";
import {
  View,
  
  StyleSheet
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useResponsive, responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth } from "react-native-responsive-hook";
import { appFonts, appstyle, colour } from "../../services";
import { useNavigation } from "@react-navigation/native";
import { Text } from "../../components";

const Heading = ({ heading, onPress, iconname }) => {
  const navigation = useNavigation();


  return (
    <View>
      <View>
        <View style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: responsivewidth(5.5),
          alignItems: "center"
        }}>
          <Icon name={iconname ? "close" : "arrow-back"} size={22} color={colour.black} onPress={onPress} />

          <Text ish5>
            {heading}
          </Text>

          <View style={{ width: responsivewidth(8) }} />
        </View>
      </View>
      <View style={{ backgroundColor: colour.bordersilver, height: responsiveheight(.1) }} />
    </View>
  );
};
 

export default Heading;
