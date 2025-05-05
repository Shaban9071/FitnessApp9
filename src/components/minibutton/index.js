import React from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import LinearGradient from "react-native-linear-gradient"
import {
    useResponsive,responsiveFont, heightPercentageToDP as responsiveheight,
    widthPercentageToDP as responsivewidth,
    heightPercentageToDP, widthPercentageToDP
}
    from "react-native-responsive-hook";
 import { appFonts, colour } from "../../services";

const Minibutton = ({ name, onPress, bgcolor,extramin }) => {
    let gradientcolor;
    if (bgcolor === "pink") {
        gradientcolor = [colour.pink, colour.pink]
    } else {
        gradientcolor = [colour.skyblue, colour.darkpink]
    }

    return (
        <View style={{flex:1}}>
            <TouchableOpacity onPress={onPress}>
                <LinearGradient
                    colors={gradientcolor}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[style.gradient,{height:extramin?responsiveheight(4):responsiveheight(6),width:extramin?responsivewidth(30):responsivewidth(40)}]}

                >
                    <Text style={{ color: colour.white, fontSize:responsiveFont(12), fontFamily:appFonts.latobold }}>{name}</Text>
                </LinearGradient>
            </TouchableOpacity>
        </View>
    )
}
const style = StyleSheet.create({
    gradient: {
 
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center"
    }
})
export default Minibutton