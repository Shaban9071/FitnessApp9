import { Dimensions } from "react-native";
import {
    heightPercentageToDP as responsiveheight, responsiveFont,
    widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";

const { width, height } = Dimensions.get('window')

export const sizes = {

    marginBottom: height * 0.025,
    marginTop: height * 0.025,
    marginHorizontal: width * 0.05,
    marginVertical: height * 0.025,
    xTinyMargin: responsiveheight(.3),
    TinyMargin: responsiveheight(.5),
    xxtinyMargin: responsiveheight(.1),
    SmallMargin: responsiveheight(1),
    SmallMarginPlus: responsiveheight(1.5),
    f2: responsiveheight(2),
    RegularMargin: responsiveheight(2.5),
    RegularMarginPlus: responsiveheight(2.8),
    MediumMargin: responsiveheight(3.5),
    LargeMargin: responsiveheight(4),
    f4plus: responsiveFont(4.5),
    xlMargin: responsiveheight(5),
    xxlMargin: responsiveheight(8),
    XxxlMargin: responsiveheight(18),
    f20:responsiveheight(20),


    icons: {
        tiny: responsiveFont(10),
        small: responsiveFont(12),
        regular: responsiveFont(14),
        medium: responsiveFont(16),
        large: responsiveFont(18),
        xl: responsiveFont(26),
        xxl: responsiveFont(36)
    },
    images: {
        small: 20,
        medium: 40,
        large: 60,
        logo: 200
    }




}


export const fontsizes = {
    h1: responsiveFont(25),
    h2: responsiveFont(36),
    h3: responsiveFont(32),
    h4: responsiveFont(28),
    h5: responsiveFont(26),
    h6: responsiveFont(20),
    xlarge: responsiveFont(20),
    h7: responsiveFont(24),
    input: responsiveFont(1.6),
    large: responsiveFont(18),
    medium: responsiveFont(16),
    f15: responsiveFont(15),
    regular: responsiveFont(14),
    smallplus: responsiveFont(13),
    small: responsiveFont(12),
    tinyplus: responsiveFont(11),
    tiny: responsiveFont(10),
    tinyminus: responsiveFont(8),
    xTiny: responsiveFont(6),
    xxTiny: responsiveFont(4),

}