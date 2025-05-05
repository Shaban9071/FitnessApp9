import React from "react";
import{ StyleSheet, View,Text }from "react-native"
import {
    heightPercentageToDP as responsiveheight,
    widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
 import { colour } from "../../services";
const Augusttext=()=>{
    return(
        <View style={{flexDirection:"row",justifyContent:"space-between",margin:responsivewidth(4)}}>
              <View style={style.calendertextview}>

<Text style={style.augusttext}>August 2034</Text>
   <View style={{paddingRight:responsivewidth(2) }}>
   <Icon name="chevron-up"  size={25} color={colour.blue} />
   <View style={{position:"absolute",top:responsiveheight(1.5)}}>
   <Icon name="chevron-down"   size={25} color={colour.blue}/>
   </View>
   </View>

           </View>
            <View style={[style.calendertextview,{alignItems:"center"}]}>
            <View style={style.arrowiconview}>
            <Icon name="arrow-left"   size={25} color={colour.blue}/>
            <Icon name="arrow-right"   size={25} color={colour.blue}/>
            </View>
            </View>
        </View>
    )
}
const style=StyleSheet.create({
    
    calendertextview:{
            flexDirection:"row",
            backgroundColor:colour.calendertextbg,
            borderRadius:20,
           
    
        },
        augusttext:{
            color:colour.blue,
            fontWeight:"bold",
            fontSize:18,
            paddingLeft:responsivewidth(3),
            paddingBottom:responsiveheight(1),
            marginTop:responsiveheight(.8)
    
        },
      
        arrowiconview:{
            flexDirection:"row",
            paddingLeft:responsivewidth(2),
            paddingRight:responsivewidth(2)

        }
})
export default Augusttext;