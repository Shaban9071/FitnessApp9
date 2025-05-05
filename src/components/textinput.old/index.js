import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth } from 'react-native-responsive-hook';
import { appFonts, appstyle, colour } from '../../services';

const Textentry = ({ placeholder, uppername }) => {
  const [value, setValue] = useState('');

  return (
    <View style={{  marginTop: responsiveheight(2) }}>
     
     <Text style={appstyle.inputuppertext}>{uppername}</Text>
      
      <View style={{ position: 'relative' ,alignItems:"center"}}>
        
        {value === '' && (
          <Text style={appstyle.inputplaceholderText}>{placeholder}</Text>
        )}

   
        <TextInput
          value={value}
          onChangeText={setValue}
          style={appstyle.inputview}
        />
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  uppertext: {
    fontFamily: appFonts.redhatmedium,
    fontSize: responsiveFont(10),
    color: colour.textcolour,
   
    marginBottom: responsiveheight(0.5),left: responsivewidth(4),
  },

  textinput: {
    fontSize: responsiveFont(12),
    paddingLeft: responsivewidth(3.5),
    borderWidth: responsivewidth(.3),
    borderRadius: responsivewidth(4),
    borderColor: colour.bordersilver,
    height: responsiveheight(6),
    width: responsivewidth(85),
    color: colour.textcolour,
  
    
  },

  placeholderText: {
    position: 'absolute',
    top: responsiveheight(1.8), 
    left: responsivewidth(4),
    fontFamily: appFonts.redhatregular,  
    fontSize: responsiveFont(13),  
    color: colour.greytext,  
    zIndex: 1,  
 
  },
});

export default Textentry;
