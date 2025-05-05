import React, { useState } from "react";
import{
View,
Text,
Image,
ImageBackground,
StyleSheet,
TouchableOpacity
}from "react-native"
import { useNavigation } from "@react-navigation/native";
 import { appFonts, colour,images } from "../../services";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
    responsiveFont,
    heightPercentageToDP as responsiveheight,
    widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";

const Videoview=({onPress,image})=>{

const[press,setpress]=useState(false)

    const navigation=useNavigation()
    return(
              <TouchableOpacity style={style.mainviewcontainer} onPress={onPress} >
                         
                         <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                             <View style={{ marginLeft: responsivewidth(3), marginTop: responsiveheight(1) }}>
                                 <Text style={style.textheading}>Split Strength</Text>
                                 <Text style={style.textheading}>Training</Text>
                                 <View style={{ flexDirection: "row", alignItems: "center" }}>
                                     <Image source={images.time} style={style.clockimage} />
                                     <Text style={style.fifty}>50 Minutes</Text>
                                 </View>
                                 <View style={{ marginTop: responsiveheight(0) }}>
                                     <Text style={style.text}>The lower abdomen and hips are</Text>
                                     <Text style={style.text}>the most difficult areas of the..</Text>
                                 </View>
                             </View>
                             <View>
                                 <ImageBackground source={image} style={style.imagecontainer} imageStyle={{borderRadius:responsivewidth(6)}}>
                                     <View>
                                       
                                             <View style={style.playiconview}>
                                                 <Icon name="play-arrow" size={20} color={colour.white} />
                                             </View>
                                         
                                     </View>
                                     <TouchableOpacity onPress={() =>setpress(!press)} style={style.staricon}>
                                     <Icon
        name="star"
        size={18}
        style={{
         color:press?colour.redstar:colour.parrot 
        }}
        />
        
        
                                     </TouchableOpacity>
                                 </ImageBackground>
                             </View>
                         </View>
                    
                    </TouchableOpacity>
    )
}
const style = StyleSheet.create({
    
 
    playiconview: {
        height: responsiveheight(3),
        width: responsivewidth(6),
        borderRadius: 20,
        backgroundColor: colour.darkpink,
        alignItems: "center",
        justifyContent: "center",
    },
    mainviewcontainer: {
        borderColor: colour.bordersilver,
        borderWidth: 1,
        height: responsiveheight(15.5),
        width: responsivewidth(85),
        borderRadius: 15,
        marginBottom: responsiveheight(2),
        borderTopRightRadius: 28,
        borderBottomRightRadius: 30,
    },
    
    clockimage: {
        resizeMode: "contain",
        height: responsiveheight(2.5),
        width: responsivewidth(5),
    },
    imagecontainer: {
        resizeMode: "contain",
        height: responsiveheight(16),
        width: responsivewidth(37),
        alignItems: "center",
        justifyContent: "center",
        borderRadius:30,
        position:"absolute",
        right:responsivewidth(-1),
        bottom:responsiveheight(-1)
        
    },
    staricon: {
        position: "absolute",
        right: responsivewidth(1),
        top: responsiveheight(1),
    },
    text: {
        fontFamily: appFonts.Popinsregular,
        color: colour.darksilver,
        fontSize: responsiveFont(9)
    
      },
      fifty: {
        fontFamily: appFonts.leaguelight,
        fontSize: responsiveFont(9),
        marginLeft: responsivewidth(.5)
    
      },
      textheading: {
        fontFamily: appFonts.popinsmedium,
        color: colour.black,
        fontSize: responsiveFont(16)
      },
   
    
});
export default Videoview;