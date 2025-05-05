import React from "react";
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  StyleSheet,
  ImageBackground,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  heightPercentageToDP as responsiveheight,
  widthPercentageToDP as responsivewidth,
  responsiveFont,
} from "react-native-responsive-hook";
import { appFonts, colour, images } from "../../services";

const Data = ({ setadded }) => {
  const playlist = [
    { name: "Play-list 1", image: images.platlistimg1 },
    { name: "Play-list 2", image: images.playlistimg2 },
  ];

  return (
    <View>
      {playlist.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={style.mainviewcontainer}
          onPress={() => setadded(true)}
        >
          <View
            style={{
              alignItems: "center",
              justifyContent: "space-between",
              flexDirection: "row",
            }}
          >
            <View
              style={{
                marginLeft: responsivewidth(2),
                top: responsiveheight(-3),
              }}
            >
              <Text
                style={{
                  fontFamily: appFonts.popinsmedium,
                  fontSize: responsiveFont(15),
                }}
              >
                {item.name}
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Image source={images.time} style={style.clockimage} />
                <Text style={style.icontext}>50 Minutes</Text>
                <View style={style.playiconview}>
                  <Icon name="play-arrow" size={8} color={colour.white} />
                </View>
                <Text style={style.icontext}>10 Videos</Text>
              </View>

              <View style={{ marginTop: responsiveheight(1) }}>
                <Text style={style.text}>The lower abdomen and hips are</Text>
                <Text style={style.text}>
                  the most difficult areas of the..
                </Text>
              </View>
            </View>

            <View>
              <ImageBackground
                
                style={style.imgcontainer}
                imageStyle={{ resizeMode: "contain" }}
              >
                <View style={style.playiconview}>
                  <Icon name="play-arrow" size={20} color={colour.white} />
                </View>
              </ImageBackground>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const style = StyleSheet.create({
  mainviewcontainer: {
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
    height: responsiveheight(1.5),
    width: responsivewidth(3),
    borderRadius: 20,
    backgroundColor: colour.darkpink,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: responsivewidth(1),
    marginRight: responsivewidth(0.5),
  },
  imgcontainer: {
    alignItems: "center",
    justifyContent: "center",
    height: responsiveheight(23),
    width: responsivewidth(43),
    top: responsiveheight(-4.3),
    left: responsivewidth(1),
  },
  clockimage: {
    resizeMode: "contain",
    height: responsiveheight(2.5),
    width: responsivewidth(5),
  },
  text: {
    fontFamily: appFonts.Popinsregular,
    color: colour.darksilver,
    fontSize: responsiveFont(8),
  },
  icontext: {
    fontFamily: appFonts.leaguelight,
    fontSize: responsiveFont(9),
    marginLeft: responsivewidth(0.5),
  },
});

export default Data;
