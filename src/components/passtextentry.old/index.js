import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput } from "react-native";
import { Icon } from '@rneui/base';
import {
  responsiveFont,
  heightPercentageToDP as responsiveheight,
  widthPercentageToDP as responsivewidth,
} from "react-native-responsive-hook";
import { appFonts, appstyle, colour } from "../../services";

const Passtextentry = ({ uppertext, placeholdertext,icon }) => {
  const [hide, setHide] = useState(true);  
  const [value, setValue] = useState('');

  return (
    <View style={{ alignItems: "center", marginTop: responsiveheight(2) }}>
      <View>
        <Text style={appstyle.inputuppertext}>{uppertext}</Text>
        <View  style={appstyle.passwordviewcorainer}>
         
          {value === '' && (
            <Text style={appstyle.inputplaceholderText} pointerEvents="none">
              {placeholdertext}
            </Text>
          )}

          <TextInput
            value={value}
            onChangeText={setValue}
            style={style.textinput}
            secureTextEntry={hide}  
          />
 {
  icon   &&
 ( <Icon
    name={hide ? "eye-off" : "eye"}
    type="feather"
    size={responsiveFont(20)}
    color={colour.textcolour}
   
    onPress={() => setHide(!hide)}
  />)
 }
        </View>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  uppertext: {
    fontFamily: appFonts.redhatmedium,
    fontSize: responsiveFont(10),
    color: colour.textcolour,
     
    marginBottom: responsiveheight(0.5),
    left: responsivewidth(4),
  },

  container: {
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    borderWidth: responsivewidth(0.3),
    borderRadius: responsivewidth(4),
    borderColor: colour.bordersilver,
    height: responsiveheight(6),
    width: responsivewidth(85),
    paddingHorizontal: responsivewidth(3),
  },

  textinput: {
    flex: 1,
    fontSize: responsiveFont(12),
    color: colour.textcolour,
    
  },

  placeholderText: {
    position: "absolute",
    top: responsiveheight(1.8),
    left: responsivewidth(4.4),
    fontFamily: appFonts.redhatregular,
    fontSize: responsiveFont(13),
    color: colour.greytext,
    zIndex: 1,
 
  },
});

export default Passtextentry;
