import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Text,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";
import {
  responsiveFont,
  heightPercentageToDP as responsiveheight,
  widthPercentageToDP as responsivewidth,
} from "react-native-responsive-hook";
import { appFonts, appstyle, colour } from "../../services";

const SearchBar = ({ onpress, placeholder }) => {
  const [value, setValue] = useState("");

  return (
    <TouchableOpacity
      style={{ alignItems: "center", marginTop: responsiveheight(1) }}
      onPress={onpress}
      
    >
      <View style={appstyle.Searchinputcontainer}>
        <Icon
          name="search"
          size={18}
          color={colour.black}
          style={{ marginLeft: responsivewidth(2) }}
        />
        <View style={{ position: "relative", flex: 1 }}>
        
          {value === "" && (
          <View style={{    position: "absolute",top: responsiveheight(-.5)}}>
               <Text style={appstyle.inputplaceholderText}>{placeholder}</Text>
            </View>
          )}

        
        <View style={{  marginLeft: responsivewidth(2),}}>
        <TextInput
            value={value}
            onChangeText={setValue}
            
          />
        </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

 
export default SearchBar;
