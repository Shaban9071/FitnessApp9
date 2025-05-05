import { StyleSheet } from "react-native";
import { fontsizes, sizes } from "../sizes";
import { colour } from "../colors";
import { appFonts } from "../assets";
import { useResponsive, responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-hook";




export const appstyle = StyleSheet.create({

  Width: {
    width: "100%"
  },
  h1: {
    fontSize: fontsizes.h1,
    color: colour.textcolour,
    fontFamily: appFonts.redhatbold,
  }, 


  h3: {
    fontFamily: appFonts.redhatregular,
    fontSize: fontsizes.tiny,
    color: colour.textcolour
  },
  h4: {
    fontSize: fontsizes.large,
    fontFamily: appFonts.redhatmedium,
    color: colour.textcolour,
  },
  h5: {

    fontSize: fontsizes.large,
    color: colour.textcolour,
    textAlign: "center",
    flex: 1,
    fontFamily: appFonts.redhatbold

  },
  h6: {
    fontFamily: appFonts.redhatmedium,
    color: colour.textcolour,
    fontSize: fontsizes.h6
  },
  h7: {
    fontFamily: appFonts.Redhatextrabold,
    fontSize: fontsizes.h7,
    color: colour.black

  },
  h8: {
    fontFamily: appFonts.Redhatextrabold,
    color: colour.white,
    fontSize: fontsizes.small,
  },
 
  text7: {
    fontFamily: appFonts.Robotoregular,
    color: colour.darksilver,
    fontSize: fontsizes.small
  },
  text8: {
    fontFamily: appFonts.Robotoregular,
    color: colour.black,
    fontSize: fontsizes.small
  },
  text9: {
    color: colour.bgwihte,
    fontFamily: appFonts.latosemibold,
    fontSize: fontsizes.tiny

  },
  text10: {
    color: colour.layerwhite,
    fontFamily: appFonts.latosemibold,
    fontSize: fontsizes.tinyminus,

  },

  text11:
  {
    fontFamily: appFonts.redhatbold,
    fontSize: fontsizes.large,
    color: colour.black,


  },
  challengestext: {
    paddingVertical: responsivewidth(2),
    fontFamily: appFonts.popinsmedium,
    fontSize: responsiveFont(15),
    paddingLeft: responsivewidth(6),
    paddingRight: responsivewidth(6),


  },
  challengesview: {
    borderRadius: 20,
    borderWidth: 1,
    marginLeft: responsivewidth(5),
    alignItems: "center",
    justifyContent: "center"

  },
  todaylistview: {
    width: responsivewidth(88),
    borderWidth: 1,
    borderColor: colour.bordersilver,
    height: responsiveheight(9.5),
    flexDirection: "row",
    alignItems: "center"
  },



 
  
  textinput: {
    flex: 1,
    fontSize: responsiveFont(12),
    color: colour.textcolour,

  },

 

  challengesimage: {
    resizeMode: "contain",
    height: responsiveheight(15),
    width: responsivewidth(28),


  },
  clockimage: {
    top: 1,
    resizeMode: "contain",
    height: responsiveheight(2),
    width: responsivewidth(4),
  },
  bordergradientjoin: {
    height: responsiveheight(3.2),
    width: responsivewidth(29),
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center"

  },
  joinview: {

    borderRadius: 15,
    backgroundColor: colour.white,
    alignItems: "center",
    justifyContent: "center",
    height: responsiveheight(3),
    width: responsivewidth(28.55)

  },
  SuccessModalView: {
    backgroundColor: "white",
    height: responsiveheight(100),
    width: responsivewidth(100),
    top: responsiveheight(50),
    borderTopLeftRadius: responsivewidth(10),
    borderTopRightRadius: responsivewidth(10),
    alignItems: "center",
    flex: 1

  },



  Homeimageview: {
    resizeMode: "contain",
    width: responsivewidth(90),
    height: responsiveheight(20)
  },

  selectedvideoiconview:
  {
    alignItems: "center",
    justifyContent: "center",
    marginTop: responsiveheight(2),
    marginRight: responsivewidth(2),
    height: responsiveheight(3),
    width: responsivewidth(6),
    borderRadius: responsivewidth(4),
    borderWidth: 1,
    borderColor: colour.darkpink
  },
  //Allignitem
  isAlligncenter: {
    alignItems: "center"
  },
  //justify content
  isjustifycenter: {
    justifyContent: "center"
  },
  JustifySpaceAround: {
    justifyContent: "space-around"
  },
  JustifySpaceBetween: {
    justifyContent: "space-between"
  },
  JustifyEnd: {

    justifyContent: "flex-end"

  },
  //flexdirection
  isFlexDirectionrow: {
    flexDirection: "row"
  },
  //Flex
  Flex1: {
    flex: 1,
  },
  FlexWrap: {
    flexWrap: "wrap"
  },



  Lineundertext: {
    backgroundColor: colour.blue,
    height: responsiveheight(.2),
    width: responsivewidth(15)

  },
  BorderLine: {
    height: responsiveheight(.1),
    backgroundColor: colour.bordersilver,
    top: responsiveheight(-1)

  },
  HeadingProfileimage: {
    height: responsiveheight(4.9),
    width: responsivewidth(10),
    borderRadius: 16

  },
  notificationview: {
    height: responsiveheight(5),
    width: responsivewidth(10.5),
    backgroundColor: colour.bgwihte,
    borderWidth: 1,
    borderColor: colour.bordersilver,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 30

  },
  ProfileLinearBoader: {
    height: responsiveheight(6),
    width: responsivewidth(12),
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: responsivewidth(3)
  },
  ProfileBoader: {
    borderWidth: 2,
    borderColor: colour.white,
    borderRadius: 20

  },
  PressOptiontext: {
    paddingHorizontal: responsivewidth(5),
    padding: responsiveheight(.5),
    fontSize: responsiveFont(14),
    fontFamily: appFonts.Popinsregular


  },

  Presstouchablecontainer: {
    borderRadius: responsivewidth(20),
    borderWidth: 1,

  },
  HeadingMenuIcon: {
    marginLeft: responsiveheight(3.7),
    height: responsiveheight(2.35),
    width: responsivewidth(5),
    borderRadius: 10,
    position: "absolute",
    borderColor: colour.blue,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colour.white

  },
  HomeImageLogo: {
    resizeMode: "contain",
    height: responsiveheight(11),
    width: responsivewidth(22)

  },


  VideoView: {
    borderColor: colour.bordersilver,
    borderWidth: 1,
    height: responsiveheight(17),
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
DownloadModalplayiconview: {

  borderRadius: 30,
  backgroundColor: colour.white,
  alignItems: "center",
  justifyContent: "center",
},

DownloadModalimgview: {
  height: responsiveheight(25),
  width: responsivewidth(85),
  alignItems: 'center',
  justifyContent: "center",
  marginTop: responsiveheight(3),


},
DownloadModalview: {
  alignItems: "center",
  backgroundColor: colour.white,
  height: responsiveheight(110),
  width: responsivewidth(100),
  top: responsiveheight(10),
  borderTopRightRadius: 40,
  borderTopLeftRadius: 40,


},

Infomodalview: {
  height: responsiveheight(60),
  width: responsivewidth(100),
  alignItems: "center",
  borderTopRightRadius: 40,
  borderTopLeftRadius: 40,
  backgroundColor: colour.white,
top:responsiveheight(40),

  flex:1

},
infoModalImage: {
  resizeMode: "contain",
  height: responsiveheight(15),
  width: responsivewidth(30)

},
  TenVideoIconView: {
    top: 2,
    height: responsiveheight(1.5),
    width: responsivewidth(3),
    borderRadius: 8,
    backgroundColor: colour.darkpink,
    alignItems: "center",
    justifyContent: "center",
  },









  Videoimagecontainer: {
    resizeMode: "contain",
    height: responsiveheight(17),
    width: responsivewidth(40),
    alignItems: "center",
    justifyContent: "center",

    position: "absolute",
    right: responsivewidth(-1),
    top: responsiveheight(-.2)


  },

  stariconview: {
    position: "absolute",
    right: responsivewidth(1),
    top: responsiveheight(1),
  },
  BorderGradientView: {
    backgroundColor: colour.transparentwhite,
    width: responsivewidth(22.5),
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    borderRadius: 20,
    height: responsiveheight(3),
  },
  BorderGradient: {
    borderWidth: 1,
    width: responsivewidth(23),
    height: responsiveheight(3),
    borderRadius: responsiveheight(1.5),
    justifyContent: 'center',
    marginTop: responsiveheight(2)
  },

 
  weekcontainer: {
    borderRadius: 7,
    marginLeft: responsivewidth(1.8),
    alignItems: "center",
    justifyContent: "center",
    height: responsiveheight(5.5),
    width: responsivewidth(11),
  },

  GradientDot: {
    height: responsiveheight(1),
    width: responsivewidth(2),
    borderRadius: 5,
    marginTop: responsiveheight(0.5),
    marginLeft: responsivewidth(2),
  },

  Tabselectedview: {
    backgroundColor: colour.white,
    padding: 4,
    paddingRight: 15,
    paddingLeft: 15,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row"

  },
  HomeHeadingimage: {
    resizeMode: "contain",
    height: responsiveheight(4),
    width: responsivewidth(9)

  },
  textabouts: {
    fontSize: fontsizes.smallplus,
    color: colour.textcolour,
    flex: 1,
    fontFamily: appFonts.redhatregular
  },
  digitabouts: {
    fontSize: fontsizes.regular,
    color: colour.textcolour,
    fontFamily: appFonts.redhatregular
  },
  AboutsView: {
    flexDirection: "row",
    marginBottom: responsiveheight(.5),


  },
  mainimage: {
    height: responsiveheight(53),
    width: responsivewidth(90)

  },
 


  inputview: {
    fontSize: fontsizes.tiny,
    paddingLeft: responsivewidth(3.5),
    borderWidth: responsivewidth(.3),
    borderRadius: responsivewidth(4),
    borderColor: colour.bordersilver,
    height: responsiveheight(6),
    width: responsivewidth(85),
    color: colour.textcolour,


  },
  inputuppertext: {

    marginBottom: sizes.TinyMargin,
    left: sizes.SmallMarginPlus,
    fontFamily: appFonts.redhatregular,
    fontSize: fontsizes.small,
    color: colour.textcolour

  },
  textinputuppertextview: {
    marginBottom: sizes.TinyMargin,
    left: sizes.SmallMarginPlus,
  },
  placeholderDefaultText: {
    position: 'absolute',
    top: responsiveheight(1.8),
    left: responsivewidth(4),
    fontFamily: appFonts.redhatregular,
    fontSize: fontsizes.small,

    zIndex: 1,

  },
  Loginlogo: {
    marginTop: responsiveheight(1),
    height: responsiveheight(15),
    width: responsivewidth(99),
    resizeMode: "contain"

  },
  PressCommentsModal: {
    backgroundColor: colour.white,
    position: "absolute",
    height: responsiveheight(32),
    marginTop: responsiveheight(1),
    width: responsivewidth(95),
    borderTopLeftRadius: responsivewidth(4),
    borderTopRightRadius: responsivewidth(4),
    shadowColor: colour.black,
    elevation: 15,
    shadowOffset: .2,


  },
  BuyModalView: {
    bottom: responsiveheight(25),
    left: responsivewidth(5),
    flex: 1

  },
  index1view: {
    zIndex: 1,
    pointerEvents: "none",
    backgroundColor: colour.layerwhite,
    position: "absolute",
    height: responsiveheight(100) - responsiveheight(8.5),
    width: responsivewidth(100),
    top: responsiveheight(8.5),

  },

  index2view: {
    zIndex: 1,
    pointerEvents: "none",
    backgroundColor: colour.layerwhite,
    position: "absolute",
    top: responsiveheight(66.8),
    height: responsiveheight(100) - responsiveheight(66.8),
    width: responsivewidth(100),


  },
  PressUppericon: {
    backgroundColor: colour.black,
    borderRadius: 5,
    marginLeft: responsivewidth(2)

  },

  PressgradientmainView: {
    height: responsiveheight(58),
    width: responsivewidth(100),
    alignItems: "center",
    justifyContent: "center"

  },
  LowerLockicon: {
    position: "absolute",
    left: responsivewidth(30),
    bottom: responsiveheight(10)

  },
  TextinputContainer: {
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    borderWidth: responsivewidth(0.3),
    borderRadius: responsivewidth(4),
    borderColor: colour.bordersilver,
    height: responsiveheight(6),
    width: responsivewidth(89),
    paddingHorizontal: responsivewidth(3),
  },
  Buttonview: {
    height: responsiveheight(7),
    width: responsivewidth(85),
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",


  },

  iconview: {
    flexDirection: "row",
    justifyContent: "flex-end",
    margin: responsiveheight(2.5),

    borderRadius: responsivewidth(10)

  },
  lockiconView: {
    position: "absolute",
    left: responsivewidth(-6),
    top: responsiveheight(8)

  },

  plusicon: {
    backgroundColor: colour.black,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colour.white,
    position: "absolute",
    left: responsivewidth(4),
    top: responsiveheight(2)

  },
  imagebottomview: {
    position: "absolute",
    bottom: 0,
    backgroundColor: colour.blacktransparent,
    height: responsiveheight(5),
    width: "100%",
    borderBottomLeftRadius: responsivewidth(6),
    borderBottomRightRadius: responsivewidth(6),
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: responsivewidth(4)

  },
  optionsview: {
    borderRadius: 14,
    height: responsiveheight(9.2),
    width: responsivewidth(84),
    justifyContent: "center",

  },
  Goalimage: {
    height: responsiveheight(8),
    width: responsivewidth(8),
    resizeMode: 'contain',
    marginLeft: responsivewidth(5),
  },

  onBoardTextImage: {
    height: responsiveheight(8),
    resizeMode: "contain",
    width: responsivewidth(80)
  },


  Buttontext: {
    fontFamily: appFonts.latobold,
    fontSize: fontsizes.medium,

  },
  Buttonuppertext: {
    fontFamily: appFonts.redhatmedium,
    fontSize: fontsizes.small,
    color: colour.textcolour,
  },
  Textaftercheckbox: {
    fontFamily: appFonts.redhatmedium,
    color: colour.textcolour,
    fontSize: fontsizes.tiny,

  },
  Profileediticon: {
    backgroundColor: colour.darkpink,
    borderRadius: responsivewidth(4),
    top: responsiveheight(-5),
    left: responsivewidth(7)

  },
Supportlogoimage: {
  resizeMode: "contain",
  height: responsiveheight(3.5),
  marginLeft: 20,
  width: responsivewidth(8)

},

CancleSubscriptionModal: {
  backgroundColor: "white",
  height: responsiveheight(50),
  width: responsivewidth(100),
  marginTop: responsiveheight(50),
  borderTopLeftRadius: responsivewidth(12),
  borderTopRightRadius: responsivewidth(12),
  alignItems: "center",
  flex: 1

},
CalendermonthWrapper: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: colour.calenderheadertbg,
  borderRadius: 25,
  paddingHorizontal: responsivewidth(3),
  paddingVertical: responsiveheight(0.5),
},
CalenderArrowContainer: {
    flexDirection: "row",
    gap: responsivewidth(5),
    backgroundColor: colour.calenderheadertbg,
    borderRadius: 25,
    paddingHorizontal: responsivewidth(3),
    alignItems: "center",
    paddingVertical: responsivewidth(1),
  },
  CalenderWeekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginLeft: responsivewidth(1),
    gap: responsivewidth(7),
    marginTop: responsiveheight(2),
  },
  CalenderDefaultDayWrapper: {
    width: responsivewidth(9.5),
    height: responsiveheight(4.8),
    borderRadius: responsivewidth(1.5),
    alignItems: "center",
    justifyContent: "center",
  },
   CalenderGradientBorderWrapper: {
    width: responsivewidth(9.5),
    height: responsiveheight(4.8),
    borderRadius: responsivewidth(2.8),
    padding: responsivewidth(0.3),
    alignItems: "center",
    justifyContent: "center",

   
  },

  CalenderGradientBorderInner: {
    width: responsivewidth(9.5),
    height: responsiveheight(5),
    borderRadius: responsivewidth(2.5),
  
    alignItems: "center",
    justifyContent: "center",
  },

SuccesfullyCancelModal: {
  backgroundColor: "white",
  height: responsiveheight(78),
  width: responsivewidth(100),
  marginTop: responsiveheight(35),
  borderTopLeftRadius: responsivewidth(12),
  borderTopRightRadius: responsivewidth(12),
  alignItems: "center",
flex:1

},
  SupportTextinputview: {
    height: responsiveheight(12),
    width: responsivewidth(85),
    borderWidth: responsivewidth(0.2),
    borderColor: colour.bordersilver,
    borderRadius: responsivewidth(2),
    padding: responsivewidth(3),
    fontFamily: appFonts.redhatregular,
    fontSize: responsiveFont(13),
    color: colour.black,
    textAlignVertical: "top", // ensures cursor starts at top-left
    marginLeft: responsivewidth(.5)
  },
  ProfilePic: {
    height: responsiveheight(12),
    width: responsivewidth(20),
    resizeMode: "contain"

  },
  PlayListModal: {
    top: responsiveheight(20),

    height: responsiveheight(80),
    width: responsivewidth(100),
    backgroundColor: colour.white,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    alignItems: "center"

},
CreateplaylistModal: {
  backgroundColor: "white",
  height: responsiveheight(50),
  width: responsivewidth(100),
  top: responsiveheight(50),
  borderTopLeftRadius: responsivewidth(10),
  borderTopRightRadius: responsivewidth(10),
  alignItems: "center",


},

  Notificationimage: {
    resizeMode: "cover",
    height: responsiveheight(4),
    width: responsivewidth(8),
    marginBottom: responsiveheight(3),
    marginLeft: responsivewidth(1.5)

  },
  MarkDayfilterContainer: {
    borderRadius: 10,
    paddingHorizontal: responsivewidth(2.5),
    paddingVertical: responsiveheight(0.8),
    alignItems: "center"

  },
 
  Monthdaysview: {
    width: responsivewidth(95),
    borderRadius: 20,
    flexDirection: "row",
    flexWrap: "wrap"
  },
  SuccesModalImage: {

    resizeMode: "contain",
    height: responsiveheight(20),
    width: responsivewidth(40)
  },

  CommunityImage: {
    resizeMode: "contain",
    height: responsiveheight(19),
    width: responsivewidth(85)

  },
  worktypeview: {
    height: responsiveheight(28),
    top: responsiveheight(22.5),
    borderRadius: responsivewidth(3),
    borderWidth: responsivewidth(.2),
    borderColor: colour.bordersilver,
    left: responsivewidth(25),
    position: "absolute",
    width: responsivewidth(40),
    backgroundColor: colour.white

  },
  modaldaysview: {
    marginBottom: responsiveheight(4),
    height: responsiveheight(35),
    width: responsivewidth(93),
    marginTop: responsiveheight(2),
    borderRadius: 20,
    backgroundColor: colour.calenderbg

  },
        
  SuccessCancleImage: {
    resizeMode: "contain",
    height: responsiveheight(25),
    width: responsivewidth(40),
    marginTop:responsiveheight(2)

},
  DaymodalContent: {
    backgroundColor: colour.white,
    height: responsiveheight(75),
    borderTopLeftRadius: responsivewidth(12),
    borderTopRightRadius: responsivewidth(12),
    padding: responsivewidth(5),
    alignItems: 'center',
    top: responsiveheight(25)

  },
  filterOptionView: {
    borderRadius: 10,
    paddingHorizontal: responsivewidth(2.5),
    paddingVertical: responsiveheight(0.4),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  linearworkouttype: {
    borderRadius: responsivewidth(5),
    borderColor: colour.darkpink,
    marginTop: responsiveheight(2.5),
    borderRadius: responsivewidth(1.5),
    marginLeft: responsivewidth(5),
    height: responsiveheight(2.5),
    width: responsivewidth(5)
  },
  worktype: {
    height: responsiveheight(2.2),
    width: responsivewidth(4.4),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: responsivewidth(1.3)

  },

  //Font families & sizes
  //popin light
  Popinlightsmall: {
    fontFamily: appFonts.popinlight,
    fontSize: fontsizes.small,
  },
  PopinlightTiny: {
    fontFamily: appFonts.popinlight,
    fontSize: fontsizes.tiny,
  },

  //popin regular
  PopinRegTinyMinus: {
    fontFamily: appFonts.Popinsregular,
    fontSize: fontsizes.tinyminus

  },
  PopinRegTiny: {
    fontFamily: appFonts.Popinsregular,
    fontSize: fontsizes.tiny

  },
  PopinRegMed: {
    fontFamily: appFonts.Popinsregular,
    fontSize: fontsizes.regular

  },
  //PopinMedium
  PopinMediumSmall: {
    fontFamily: appFonts.popinsmedium,
    fontSize: fontsizes.small,


  },
  PopinMediumRegular: {
    fontFamily: appFonts.popinsmedium,
    fontSize: fontsizes.regular,


  },
  PopinMediumMed: {
    fontFamily: appFonts.popinsmedium,
    fontSize: fontsizes.medium
  },
  //Popin semi bold
  PopinsemiBoldSmallplus: {
    fontFamily: appFonts.popinsemibold,
    fontSize: fontsizes.smallplus

  },
  PopinsemiBoldSmall: {
    fontFamily: appFonts.popinsemibold,
    fontSize: fontsizes.small

  },
  PopinsemiBoldReg: {
    fontFamily: appFonts.popinsemibold,
    fontSize: fontsizes.regular

  },
  PopinsemiBoldMedium: {
    fontFamily: appFonts.popinsemibold,
    fontSize: fontsizes.medium

  },

  //PopinBold
  PopinBoldMedium: {
    fontFamily: appFonts.popinbold,
    fontSize: fontsizes.medium
  },
  PopinBoldReg: {
    fontFamily: appFonts.popinbold,
    fontSize: fontsizes.regular
  },


  //LatoBold
  LatoBoldTiny: {
    fontFamily: appFonts.latobold,
    fontSize: fontsizes.tiny,

  },
  LatoBoldSmall: {
    fontFamily: appFonts.latobold,
    fontSize: fontsizes.small,

  },
  LatoBoldMedium: {
    fontFamily: appFonts.latobold,
    fontSize: fontsizes.medium,

  },
  LatoBoldReg: {
    fontFamily: appFonts.latobold,
    fontSize: fontsizes.regular,

  },
  LatoBoldxl: {
    fontSize: fontsizes.xlarge,
    fontFamily: appFonts.latobold,
  },
  //LatoSemiBold

  LatoSemiBoldTiny: {
    fontFamily: appFonts.latosemibold,
    fontSize: fontsizes.tiny

  },

  LatoSemiBoldReg: {
    fontFamily: appFonts.latosemibold,
    fontSize: fontsizes.regular,

  },

  //Lato Black
  LatoBlackh1: {
    fontFamily: appFonts.latoblack,
    fontSize: fontsizes.h1,
  },

  //RedHatMedium
  RedhatMediumTiny: {
    fontSize: fontsizes.tiny,
    fontFamily: appFonts.redhatmedium
  },

  RedhatMediumSmall: {
    fontSize: fontsizes.small,
    fontFamily: appFonts.redhatmedium
  },

  //RedHatBold
  RedHatBoldTiny: {
    fontSize: fontsizes.tiny,
    fontFamily: appFonts.redhatbold,
  },
  RedHatBoldSmall: {
    fontSize: fontsizes.small,
    fontFamily: appFonts.redhatbold,
  },
  RedHatBoldReg: {
    fontSize: fontsizes.regular,
    fontFamily: appFonts.redhatbold,
  },
  RedHatBoldMedium: {
    fontSize: fontsizes.medium,
    fontFamily: appFonts.redhatbold,
  },
  RedHatBoldLarge: {
    fontSize: fontsizes.large,
    fontFamily: appFonts.redhatbold,
  },
  RedHatBoldh1: {
    fontSize: fontsizes.h1,
    fontFamily: appFonts.redhatbold,
  },
  //RedhatExtraBold

  RedhatxBoldSmall: {
    fontFamily: appFonts.Redhatextrabold,
    fontSize: fontsizes.small,
  },

  //RedHatRegular

  RedHatRegularsTinyplus: {
    fontFamily: appFonts.redhatregular,
    fontSize: fontsizes.tinyplus,
  },
  RedHatRegularsmall: {
    fontFamily: appFonts.redhatregular,
    fontSize: fontsizes.small,
  },
  //Roboto REGULAR

  RobotoRegulartinyminus: {
    fontSize: fontsizes.tinyminus,
    fontFamily: appFonts.Robotoregular,
  },
  RobotoRegularTiny: {
    fontSize: fontsizes.tiny,
    fontFamily: appFonts.Robotoregular,
  },
  RobotoRegularReg: {
    fontSize: fontsizes.regular,
    fontFamily: appFonts.Robotoregular,
  },
  //KulimLightitalic
  KulimLightitalicXlarge: {
    fontSize: fontsizes.xlarge,
    fontFamily: appFonts.KulimLightitalic,
  },
  //LeagueLight TinyMinus
  LeagueTiny: {
    fontFamily: appFonts.leaguelight,
    fontSize: fontsizes.tiny,


  },
  //League Regular
  LeagueRegSmall: {
    fontFamily: appFonts.leagueRegular,
    fontSize: fontsizes.small,


  },
  LeagueRegMedium: {
    fontFamily: appFonts.leagueRegular,
    fontSize: fontsizes.medium,


  },
  LeagueRegReg: {
    fontFamily: appFonts.leagueRegular,
    fontSize: fontsizes.regular,


  },
 
  
  //  Monteseratbold,
  Monteseratboldxl: {
    fontFamily: appFonts.monteseratbold,
    fontSize: fontsizes.xlarge
  },
//Dm  Text
DmMedium: {
 
  fontFamily:appFonts.DmMedium,
  fontSize: fontsizes.medium,
},
  weekDayText: {
    color: colour.blue,
    fontFamily:appFonts.DmMedium,
    flex: 1,
    textAlign: "center",
  },

  //Margin Horizantal
  MarginHorizantalTiny: {
    marginHorizontal: sizes.TinyMargin
  },
  MarginHorizantalSmall: {
    marginHorizontal: sizes.SmallMargin
  },
  MarginHorizantalSmallPlus: {
    marginHorizontal: sizes.SmallMarginPlus
  },
  MarginHorizantalReg: {
    marginHorizontal: sizes.RegularMargin
  },
  MarginHorizantalRegPlus: {
    marginHorizontal: sizes.RegularMarginPlus
  },
  MarginHorizantalMed: {
    marginHorizontal: sizes.MediumMargin
  },
  MarginHorizantalLarge: {
    marginHorizontal: sizes.LargeMargin
  },
  //Margin Vertical
  MarginVerticalTiny: {
    marginVertical: sizes.TinyMargin
  },
  MarginVerticalSmall: {
    marginVertical: sizes.SmallMargin
  },
  MarginVerticalRegular: {
    marginVertical: sizes.RegularMargin
  },
  MarginVerticalMedium: {
    marginVertical: sizes.MediumMargin
  },
  //Margin
  MarginTiny: {
    margin: sizes.TinyMargin
  },
  MarginRegular: {
    margin: sizes.RegularMargin
  },
  MarginSmall: {
    margin: sizes.SmallMargin
  },
  MarginMedium: {
    margin: sizes.MediumMargin
  },
  //margin left
  MarginRightTiny: {
    marginRight: sizes.TinyMargin
  },
  MarginRightRegular: {
    marginRight: sizes.RegularMargin
  },
  MarginRightSmall: {
    marginRight: sizes.SmallMargin
  },
  MarginRightMedium: {
    marginRight: sizes.MediumMargin
  },

  //BorderWith
  BoaderWidthxxTiny: {
    borderWidth: sizes.xxtinyMargin
  },
  //boarder Radius
  BorderRadiusf20: {
    borderRadius: sizes.f20
  },
  //BorderColor
  BoaderSilver: {
    borderColor: colour.bordersilver
  },
  BoaderDarkPink: {
    borderColor: colour.darkpink
  },
  //Bg colors
  whitebg: {
    backgroundColor: colour.white
  },
  DarkPinkBg: {
    backgroundColor: colour.darkpink
  },
  bgSilver: {
    backgroundColor: colour.bordersilver
  },


  //Colors
  textcolor: {
    color: colour.textcolour
  },




  white: {
    color: colour.white
  },
  black: {
    color: colour.black
  },
  grey: {
    color: colour.greytext
  },
  Darksilver: {
    color: colour.darksilver,

  },
  DarkPink: {
    color: colour.darkpink
  },

  DarkBlue: {
    color: colour.darkblue
  },
  Blue: {
    color: colour.blue
  },
  //Padding Horizantal
  paddingHorizontalSmall: {
    paddingHorizontal: sizes.SmallMargin
  },
  paddingHorizontalf2: {
    paddingHorizontal: sizes.f2
  },
  paddingHorizontalRegular: {
    paddingHorizontal: sizes.RegularMargin
  },
  paddingHorizontalf4plus: {
    paddingHorizontal: sizes.f4plus
  },

  paddingHorizontalLarge: {
    paddingHorizontal: sizes.LargeMargin
  },
  //Padding verticall
  PaddingVerticalSmall: {
    padding: sizes.SmallMargin,
  },
  PaddingVerticalTiny: {
    padding: sizes.TinyMargin,
  },
  PaddingVerticalxTiny: {
    padding: sizes.xTinyMargin,
  },

  //marginleft
  MarginLeftSmall: {
    marginLeft: sizes.SmallMargin,
  },
  MarginLeftSmallplus: {
    marginLeft: sizes.SmallMarginPlus,
  },
  MarginLeftRegular: {
    marginLeft: sizes.RegularMargin,
  },
  MarginLeftMedium: {
    marginLeft: sizes.MediumMargin,
  },
  MarginLeftLarge: {
    marginLeft: sizes.LargeMargin,
  },
  MarginLeftxl: {
    marginLeft: sizes.xlMargin
  },
  MarginLeftxxl: {
    marginLeft: sizes.xxlMargin
  },

  //top
  TopRegular: {
    top: sizes.RegularMargin
  },
  //Bottom
  BottomRegular: {
    bottom: sizes.RegularMargin,
  },

  agreeboxview: {
    height: responsiveheight(1.9),
    width: responsivewidth(3.8),
    borderRadius: 2,
    borderWidth: 1.5,
    borderColor: colour.blue,
    alignItems: "center",
    justifyContent: "center",
    marginRight: responsivewidth(1)

  },
  clickabletext: {
    fontFamily: appFonts.redhatbold,
    fontSize: fontsizes.tiny,
    color: colour.blue

  },
  logincheckboxview: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: responsiveheight(1.5),
    marginLeft: responsivewidth(9),
    marginRight: responsivewidth(9)
  },
  createcheckboxview: {

    paddingTop: responsiveheight(2),
    flexDirection: "row",
    marginLeft: responsivewidth(10)


  },
  subcribetextview: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colour.black,
    borderRadius: responsivewidth(5),
    marginHorizontal: responsivewidth(16),
    marginTop: responsiveheight(2),
    marginBottom: responsiveheight(1)

  },
  CalendarStyle: {
    height: responsiveheight(43),
    width: responsivewidth(90),
    backgroundColor:colour.calenderbg,
    borderRadius: 20,
    borderWidth: 1,

    borderColor: colour.calenderbg,
    overflow: "hidden",
  },
  dayTouchable: {
    width: responsivewidth(10),
    height: responsiveheight(4.5),
    alignItems: "center",
    justifyContent: "center",
   
  },
  CalendergradientDay: {
    width: responsivewidth(9.5),
    height: responsiveheight(4.8),
    borderRadius: responsivewidth(1.5),
    alignItems: "center",
    justifyContent: "center",
  },
  minibuttonview: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: sizes.SmallMarginPlus,
    paddingLeft: responsivewidth(7)
  },
  Aboutsmodalview: {
    height: responsiveheight(100),
    width: responsivewidth(100),
    backgroundColor: colour.white,
    borderTopLeftRadius: responsiveheight(5),
    borderTopRightRadius: responsiveheight(5),
    marginTop: responsiveheight(1),
    flex: 1

  },
  textcontentmodal: {
    color: colour.white,
    fontSize: fontsizes.tinyminus,
    fontFamily: appFonts.Robotoregular,
    top: responsiveheight(-3)

  },
 

  Viewcontentcontainer: {
    height: responsiveheight(10.5),
    width: responsivewidth(19.5),
    margin: responsivewidth(0.8),
    borderRadius: responsivewidth(4.5),
  },
  SubcriptionContentImage: {
    top: 3,
    resizeMode: "contain",
    height: responsiveheight(11),
    width: responsivewidth(12),
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  PlanView: {
    flexDirection: "row",
    height: responsiveheight(10.6),
    width: responsivewidth(83.3),
    borderRadius: responsivewidth(3.5),
    alignItems: "center",
    justifyContent: "space-between"
  },
  PlanlinearView: {
    height: responsiveheight(11),
    width: responsivewidth(84),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: responsivewidth(4)

  },
  Planicon: {
    borderWidth: 2,
    marginRight: responsivewidth(2),

    height: responsiveheight(2.4),
    width: responsivewidth(5),
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",

  },

  Viewtrailmodal: {
    height: responsiveheight(100),
    width: responsivewidth(100),
    backgroundColor: colour.white,
    borderTopLeftRadius: responsiveheight(5),
    borderTopRightRadius: responsiveheight(5),
    top: responsiveheight(8),
    right: responsivewidth(5),
    flex: 1

  },
  Enternumberview: {
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    borderWidth: responsivewidth(0.3),
    borderRadius: responsivewidth(4),
    borderColor: colour.bordersilver,
    height: responsiveheight(6),
    width: responsivewidth(85),
    paddingHorizontal: responsivewidth(3),
  },
  Enternumbertext: {
    fontFamily: appFonts.Robotoregular,
    fontSize: fontsizes.smallplus,
    color: colour.greytext,


  },
  OnBoardindicator: {
    height: responsiveheight(0.3),
    width: responsivewidth(5),
    borderRadius: responsivewidth(.5)
  },
  OnBoardimage: {
    flex: 2,
    resizeMode: "cover",
    width: responsivewidth(100),

  },
  OnboardgradientOverlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '60%',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  onBoardswiper: {
    marginTop: responsiveheight(2),
    flexDirection: "row",
    backgroundColor: colour.black,
    justifyContent: "center",
    marginBottom: responsiveheight(4),
    borderWidth: 2,
    borderColor: colour.black,
    borderRadius: 12
  },
  onBoardtextView: {
    alignItems: "center",
    backgroundColor: colour.white,
    top: responsiveheight(-2)

  },
   
  

  Searchinputcontainer: {
    height: responsiveheight(5),
    width: responsivewidth(88),
    borderWidth: 1,
    borderColor: colour.bordersilver,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    paddingHorizontal: responsivewidth(2),

  },
  textinputviewcontainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colour.bgwihte,
    height: responsiveheight(6),
    width: responsivewidth(85),
    borderRadius: responsivewidth(2),
    bottom: responsiveheight(4)

  },
 

  announcmenttextview: {
    justifyContent: "space-between",
    flexDirection: "row",
    marginTop: responsiveheight(1),
    marginBottom: responsiveheight(1),
    marginHorizontal: responsivewidth(5)
  },
  CommmentsmodalView: {
    backgroundColor: colour.white,
    position: "absolute",
    height: responsiveheight(70),
    width: responsivewidth(95),
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    shadowColor: colour.black,
    elevation: 10,
    shadowOffset: .2,
    left: responsivewidth(2.5),


  },
  commentsimage: {
    height: responsiveheight(5),
    width: responsivewidth(10),
    borderRadius: responsiveheight(5),
    marginTop: responsiveheight(1),
    marginLeft: responsivewidth(4)
  },
  buymodalview: {
    height: responsiveheight(65),
    width: responsivewidth(100),
    alignItems: "center",
    borderTopRightRadius: 18,
    borderTopLeftRadius: 18,
    backgroundColor: colour.white,
    top: responsiveheight(5)


  },
  buymodalimgview: {
    backgroundColor: colour.blacktransparent,
    height: responsiveheight(8),
    width: responsivewidth(80),
    marginTop: responsiveheight(5),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 20
  },

  buymodalimg: {
    resizeMode: "contain",
    height: responsiveheight(5),
    width: responsivewidth(10),
    marginLeft: responsivewidth(4)

  },


})