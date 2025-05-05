import React from "react";
import {
    StyleSheet,
    Text
} from "react-native"
import { appstyle } from "../../services";



export default function ({
    children,
    colour,
    pointerEvents,
    style,
    //top 
    isTopRegular,


    //Allign Text
    isAlligncenter,
    //Headings
    ish1,
    ish2,
    ish3,
    ish4,
    ish5,
    ish6,
    ish7,
    ish8,


    isChallengeText,
    isPressOptionText,
    //Padding HOrizantal

    isPaddingHorizsmall,
    isPaddingHorizReg,
    isPaddingHorizf4plus,
    //Padding Vertical
    isPaddingVersmall,
    isPaddingVerTiny,
    //Font families & sizes
    //KulimLightitalic
    isKulimItalicxL,
    //PopinRegular
    isPopinRegMed,
    isPopinRegTinyminus,
    isPopinRegTiny,
    //PopinMedium
    isPopinMedReg,
    isPopinMedMed,
    //Popin semi bold
    isPopinSBSmallp,
    isPopinSBSmall,
    isPopinSBSmallReg,
    isPopinSBSmallMed,
    //popin light
    isPopinLightSmall,
    isPopinLightTiny,
    //PopinBold
    isPopinBoldMed,
    isPopinBoldReg,
    //Redhatmedium
    isRedMedTiny,
    isRedMedsmall,
    //RedHatRegular
    isRedRegSmall,
    //Redhatbold
    isRedBoldLarge,
    isRedBoldh1,
    isRedBoldMed,
    isRedBoldReg,
    isRedBoldTiny,
    isRedBoldsmall,
    //Redhatextrabold
    isRedxBoldsmall,
    //LatoBold
    isLatoBoldTiny,
    isLatoBoldSmall,
    isLatoBoldMed,
    isLatoBoldReg,
    isLatoBoldxL,
    //LatosemiBold
    isLatoSemiBoldTiny,
    isLatoSemiBoldReg,
    //LatoBlack
    isLatoBlackh1,
    //Roboto Regular
    isRobotoRegtinyminus,
    isRobotoRegReg,
    isRobotoRegTiny,

    //League Light
    isLeagueTiny,
    //league Regular 
    isLeaugeRegSmall,
    isLeaugeRegMed,
    isLeaugeRegReg,
    isMonteseratboldxl,
    //Week day Text
    isWeekDayText,
    //Dm
    isDmMed,
    //colors
    textcolor,
    iswhite,
    isgrey,
    isDarkBlue,
    isDarkPink,
    isBlue,
    isBlack,
    isDarkSilver,
    //palceholder
    isPlaceholderdefaulttext,
    isInputuppertext,
    isTextentry
}) {


    return (

        <Text style={[
            {
                color: colour, pointerEvents
            },


            style,
            //Top

            isTopRegular && styles.TopRegular,


            //Allign TEXT
            isAlligncenter && styles.TextAllignCenter,


            //Headings
            ish1 && styles.h1,
            ish2 && styles.h2,
            ish3 && styles.h3,
            ish4 && styles.h4,
            ish5 && styles.h5,
            ish6 && styles.h6,
            ish7 && styles.h7,



            //Font families & sizes
            //KulimLightitalic
            isKulimItalicxL && styles.KulimLightItalicXlarge,
            //PopinRegular
            isPopinRegTinyminus && styles.PopinRegularTinyMinus,
            isPopinRegTiny && styles.PopinRegularTiny,
            isPopinRegMed && styles.PopinRegularMed,
            //PopinMedium
            isPopinMedMed && styles.PopinMediumMedium,
            isPopinMedReg && styles.PopinMediumRegular,
            //popin light
            isPopinLightSmall && styles.PopinLightSmall,
            isPopinLightTiny && styles.PopinLightTiny,
            //PopinBold
            isPopinBoldMed && styles.PopinBoldMedium,
            isPopinBoldReg && styles.PopinBoldReg,
            //Popin semi bold
            isPopinSBSmallp && styles.PopinSemiBoldSmallPlus,
            isPopinSBSmall && styles.PopinSemiBoldSmall,
            isPopinSBSmallReg && styles.PopinSemiBoldReg,
            isPopinSBSmallMed && styles.PopinSemiBoldMed,
            //RedHatRegula,
            isRedRegSmall && styles.RedHatRegSmall,
            //RedHatMedium
            isRedMedTiny && styles.RedHatMedTiny,
            isRedMedsmall && styles.RedHatMedSmall,
            //Redhatbold
            isRedBoldLarge && styles.RedHatBoldLarge,
            isRedBoldReg && styles.RedHatBoldReg,
            isRedBoldMed && styles.RedHatBoldMed,
            isRedBoldTiny && styles.RedHatBoldTiny,
            isRedBoldsmall && styles.RedHatBoldSmall,
            isRedBoldh1 && styles.RedHatBoldH1,
            //RedHatExtraBold
            isRedxBoldsmall && styles.RedHatxBoldSmall,
            //LatoBold
            isLatoBoldTiny && styles.LatoBoldTiny,
            isLatoBoldSmall && styles.LatoBoldSmall,
            isLatoBoldReg && styles.LatoBoldRegular,
            isLatoBoldMed && styles.LatoBoldMedium,
            isLatoBoldxL && styles.LatoBoldxl,
            //LatosemiBold
            isLatoSemiBoldTiny && styles.LatoSemiBoldTiny,
            isLatoSemiBoldReg && styles.LatoSemiBoldReg,
            //LatoBlack
            isLatoBlackh1 && styles.LatoBlackh1,
            //Roboto Regular
            isRobotoRegtinyminus && styles.RobotoRegularTinyminus,
            isRobotoRegTiny && styles.RobotoRegularTiny,
            isRobotoRegReg && styles.RobotoRegularReg,
            //League Light
            isLeagueTiny && styles.LeagueLightTiny,
            //league Regular 
            isLeaugeRegSmall && styles.LeagueRegSmall,
            isLeaugeRegMed && styles.LeagueRegMed,
            isLeaugeRegReg && styles.LeagueRegReg,
            //Monteseratbold
            isMonteseratboldxl && styles.Monteseratboldxl,
            //Week day Text
            isWeekDayText && styles.WeekDayText,
            //Dm 
            isDmMed && styles.DmMed,
            //colors
            textcolor && styles.textcolor,
            iswhite && styles.white,
            isgrey && styles.grey,
            isDarkSilver && styles.DarkSilver,
            isDarkBlue && styles.DarkBlue,
            isDarkPink && styles.DarkPink,
            isBlue && styles.Blue,
            isBlack && styles.black,
            //Placeholder
            isPlaceholderdefaulttext && styles.Placeholderdefaultext,
            isInputuppertext && styles.InputUpperText,
            isTextentry && styles.Textentrystyle,
            //Padding HOrizantal
            isPaddingHorizsmall && styles.PaddingHorizontalSmall,
            isPaddingHorizReg && styles.PaddingHorizontalRegular,
            isPaddingHorizf4plus && styles.PaddingHorizontalf4plus,
            //Padding Vertical
            isPaddingVersmall && styles.PaddingVersmall,
            isPaddingVerTiny && styles.PaddingVerTiny,

            isPressOptionText && styles.PressOptionText,
            isChallengeText && styles.ChallengeText,

        ]}>
            {children}
        </Text>






    )

}


const styles = StyleSheet.create({
    h1: {
        ...appstyle.h1
    },
    h2: {
        ...appstyle.h2,
    },
    h3: {
        ...appstyle.h3
    },
    h4: {
        ...appstyle.h4
    },
    h5: {
        ...appstyle.h5
    },
    h6: {
        ...appstyle.h6
    },
    h7: {
        ...appstyle.h7
    },
    //Text allign
    TextAllignCenter: {
        textAlign: "center"
    },


    //Font families & sizes

    //Dm
    DmMed:{
        ...appstyle.DmMedium
    },
    //RedHatMedium:
    RedHatMedTiny: {
        ...appstyle.RedhatMediumTiny
    },
    RedHatMedSmall: {
        ...appstyle.RedhatMediumSmall
    },

    //RedHatRegular
    RedHatRegSmall: {
        ...appstyle.RedHatRegularsmall
    },
    //RedhatBold
    RedHatBoldLarge: {
        ...appstyle.RedHatBoldLarge
    },
    RedHatBoldH1: {
        ...appstyle.RedHatBoldh1
    },
    RedHatBoldMed: {
        ...appstyle.RedHatBoldMedium
    },
    RedHatBoldReg: {
        ...appstyle.RedHatBoldReg
    },
    RedHatBoldTiny: {
        ...appstyle.RedHatBoldTiny
    }, RedHatBoldSmall: {
        ...appstyle.RedHatBoldSmall
    },


    //RedHatExtraBold
    RedHatxBoldSmall: {
        ...appstyle.RedhatxBoldSmall
    },
    //LatoBold
    LatoBoldTiny: {
        ...appstyle.LatoBoldTiny
    },
    LatoBoldSmall: {
        ...appstyle.LatoBoldSmall
    },
    LatoBoldMedium: {
        ...appstyle.LatoBoldMedium
    },

    LatoBoldRegular: {
        ...appstyle.LatoBoldReg
    },
    LatoBoldxl: {
        ...appstyle.LatoBoldxl
    },
    //Lato Black
    LatoBlackh1: {
        ...appstyle.LatoBlackh1
    },
    //LatosemiBold
    LatoSemiBoldTiny: {
        ...appstyle.LatoSemiBoldTiny
    },
    LatoSemiBoldReg: {
        ...appstyle.LatoSemiBoldReg
    },
    //league regular
    LeagueRegSmall: {
        ...appstyle.LeagueRegSmall
    },
    LeagueRegMed: {
        ...appstyle.LeagueRegMedium
    },
    LeagueRegReg: {
        ...appstyle.LeagueRegReg
    },
    //Robotoregular
    RobotoRegularTinyminus: {
        ...appstyle.RobotoRegulartinyminus
    },
    RobotoRegularTiny: {
        ...appstyle.RobotoRegularTiny
    },
    RobotoRegularReg: {
        ...appstyle.RobotoRegularReg
    },
    //Popin semi bold
    PopinSemiBoldSmallPlus: {
        ...appstyle.PopinsemiBoldSmallplus
    },
    PopinSemiBoldSmall: {
        ...appstyle.PopinsemiBoldSmall
    },
    PopinSemiBoldReg: {
        ...appstyle.PopinsemiBoldReg
    },
    PopinSemiBoldMed: {
        ...appstyle.PopinsemiBoldMedium
    },
    //PopinMedium
    PopinMediumRegular: {
        ...appstyle.PopinMediumRegular
    },
    PopinMediumMedium: {
        ...appstyle.PopinMediumMed
    },
    //PopinRegular
    PopinRegularTiny: {
        ...appstyle.PopinRegTiny
    },
    PopinRegularTinyMinus: {
        ...appstyle.PopinRegTinyMinus
    },
    PopinRegularMed: {
        ...appstyle.PopinRegMed
    },
    //popin light
    PopinLightSmall: {
        ...appstyle.Popinlightsmall
    },
    PopinLightTiny: {
        ...appstyle.PopinlightTiny
    },
    //PopinBold
    PopinBoldMedium: {
        ...appstyle.PopinBoldMedium
    },
    PopinBoldReg: {
        ...appstyle.PopinBoldReg
    },
    //KulimLightItalic
    KulimLightItalicXlarge: {
        ...appstyle.KulimLightitalicXlarge
    },
    //LeagueLight
    LeagueLightTiny: {
        ...appstyle.LeagueTiny
    },
    //Monteseratbold
    Monteseratboldxl: {
        ...appstyle.Monteseratboldxl
    },
    //Week Day Text
    WeekDayText: {
        ...appstyle.weekDayText
    },
    //Colors
    textcolor: {
        ...appstyle.textcolor
    },
    white: {
        ...appstyle.white
    },
    DarkSilver: {
        ...appstyle.Darksilver
    },
    DarkPink: {
        ...appstyle.DarkPink
    },
    black: {
        ...appstyle.black
    },
    grey: {
        ...appstyle.grey
    },
    DarkBlue: {
        ...appstyle.DarkBlue,
    },
    Blue: {
        ...appstyle.Blue,
    },
    //text input
    Placeholderdefaultext: {
        ...appstyle.placeholderDefaultText
    },
    InputUpperText: {
        ...appstyle.inputuppertext
    },
    Textentrystyle: {
        ...appstyle.textinput
    },
    //Top
    TopRegular: {
        ...appstyle.TopRegular
    },

    //Padding Vertical
    PaddingVersmall: {
        ...appstyle.PaddingVerticalSmall
    },
    PaddingVerTiny: {
        ...appstyle.PaddingVerticalTiny
    },

    //Padding Horizantal
    PaddingHorizontalSmall: {
        ...appstyle.paddingHorizontalSmall
    },
    PaddingHorizontalRegular: {
        ...appstyle.paddingHorizontalRegular
    },
    PaddingHorizontalf4plus: {
        ...appstyle.paddingHorizontalf4plus
    },

    PressOptionText: {
        ...appstyle.PressOptiontext
    },
    ChallengeText: {
        ...appstyle.challengestext
    }
})