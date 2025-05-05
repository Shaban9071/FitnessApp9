import React, { useState } from "react";
import{
    StyleSheet,
    
    TouchableOpacity,
    View
}from "react-native"
import { useResponsive,responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-hook";
 
import LinearGradient from "react-native-linear-gradient";
 import { appFonts, appstyle, buttonGradient,colour } from "../../services";
 import { Text } from "../../components";
const Button=({name,onpress,color,bgcolor,border})=>{

 

     
    let gradientColor ;
 
  if (bgcolor === "gradient") {
        gradientColor = buttonGradient.colors;   
    } 
    else if(bgcolor==="white"){
        gradientColor=[colour.white,colour.white]
    }
    else if(bgcolor==="skyblue"){
        gradientColor=[colour.skyblue,colour.skyblue]
    }
    else if(bgcolor==="pink"){
        gradientColor=[colour.pink,colour.pink]
    }
    else if(bgcolor==="Dark-pink"){
        gradientColor=[colour.darkpink,colour.darkpink]
    }
    else if(bgcolor==="darksky"){
        gradientColor=[colour.darkskyblue,colour.darkskyblue]
    }
    else {
        gradientColor = [colour.bordersilver,colour.bordersilver];   
    }

 
    return( 
        <View style={{alignItems:"center",marginVertical:responsiveheight(.5)}}>
             <LinearGradient
                colors={gradientColor}
                start={buttonGradient.start}
                end={buttonGradient.end}
                style={{borderRadius:50}}
            
              >
                 <TouchableOpacity style={[appstyle.Buttonview,{ borderColor:border?colour.bordersilver:null,borderWidth:border?1:null}]} onPress={onpress} >
    
    <Text isLatoBoldMed  colour={color}>{name}</Text>
                      </TouchableOpacity>
              </LinearGradient>
        </View>
 
    )
}



const style=StyleSheet.create({
    parentview:{
        height:responsiveheight(7),
        width:responsivewidth(85),
        borderRadius:50,
        alignItems:"center",
        justifyContent:"center",
    
    },
        
})
export default Button