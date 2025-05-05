 import React, { useState } from "react";
 import{ StyleSheet,Text, View,TextInput, TouchableOpacity }from "react-native"
 import Icons from "react-native-vector-icons/Octicons"
 import { useResponsive, responsiveFont,heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-hook";
 import { appFonts, appstyle, colour } from "../../services";
 

 const  Inputnumber=({uppertext,placeholdertext,coloricon})=>{
const [hide,sethide]=useState(false)
const [value, setValue] = useState('');


    return(
  <View style={{ alignItems: "center", marginTop: responsiveheight(2) }}>
       <View>
         <Text style={appstyle.inputuppertext}>{uppertext}</Text>
         <View style={appstyle.Enternumberview}>
          
           {value === '' && (
             <Text style={appstyle.Enternumbertext} pointerEvents="none">
               {placeholdertext}
             </Text>
           )}
 
        
 
            <TouchableOpacity onPress={()=>sethide(!hide)}>
            <Icons
             name={hide?"chevron-right":"chevron-down"}
             size={responsiveFont(20)}
             color={colour.textcolour}
        
           />
            </TouchableOpacity>
         </View>
       </View>
    

</View>
    )
 }
 
 export default Inputnumber;