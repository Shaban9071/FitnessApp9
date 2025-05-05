import React from "react";
import{
View,
Text,
TouchableOpacity,
Image,
ImageBackground,
StyleSheet
}from "react-native"
import {
    responsiveFont,
    heightPercentageToDP as responsiveheight,
    widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";
import Icon from "react-native-vector-icons/MaterialIcons";
 import { appFonts, colour,images } from "../../services";
import { useNavigation } from "@react-navigation/native";
const Workoutview=({name,image,onPress})=>{
    const navigation=useNavigation()
return(


        <TouchableOpacity style={style.mainviewcontainer} onPress={onPress}>
            <View style={{ alignItems: "center", justifyContent: "space-between", flexDirection: "row" }}>
                <View style={{ marginLeft: responsivewidth(2), top: responsiveheight(-3) }}>
                    <Text style={style.textheading}>{name}</Text>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <Image source={images.time} style={style.clockimage} />
                        <Text style={style.fifty}>50 Minutes</Text>
                        <View style={[style.playiconview, { height: responsiveheight(2), width: responsivewidth(4.2), borderRadius: 8,marginLeft:responsivewidth(1) }]}>
                            <Icon name="play-arrow" size={12} color={colour.white} />
                        </View>
                        <Text style={style.fifty}>10 Videos</Text>


                    </View>
                    <View style={{ marginTop: responsiveheight(1) }}>
                        <Text style={style.text}>The lower abdomen and hips are</Text>
                        <Text style={style.text}>the most difficult areas of the..</Text>
                    </View>


                </View>
                <View>
                    <ImageBackground source={image} style={style.imgcontainer} imageStyle={{ resizeMode: "contain" }}>
                        <View style={style.playiconview}>
                            <Icon name="play-arrow" size={20} color={colour.white} />
                        </View>
                    </ImageBackground>
                </View>

            </View>




        </TouchableOpacity>

)
}
 const style=StyleSheet.create({
optiontext:{   paddingLeft: responsivewidth(3),
    paddingRight: responsivewidth(3),
    padding: responsiveheight(.5),
    fontSize: 16

},mainviewcontainer: {
    borderColor: colour.bordersilver,
    borderWidth: 1,
    height: responsiveheight(15),
    width: responsivewidth(85),
    borderRadius: 15,
    marginBottom: responsiveheight(2),
    borderTopRightRadius: 28,
    borderBottomRightRadius: 30,

},
    
    playiconview: {
        height: responsiveheight(4),
        width: responsivewidth(8),
        borderRadius: 20,
        backgroundColor: colour.darkpink,
        alignItems: "center",
        justifyContent: "center",
    },
    imgcontainer: {
        alignItems: "center",
        justifyContent: "center",
        height: responsiveheight(23),
        width: responsivewidth(42),
        top: responsiveheight(-4.2)

    },
    clockimage: {
        resizeMode: "contain",
        height: responsiveheight(2.5),
        width: responsivewidth(5),
    },
    text: {
        fontFamily: appFonts.Popinsregular,
        color: colour.darksilver,
        fontSize: responsiveFont(8)
    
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

 })
export default Workoutview