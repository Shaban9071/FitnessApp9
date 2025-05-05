import React, { useEffect, useState } from "react";
import {
  View,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { appstyle, colour, images } from "../../services";

import {
  heightPercentageToDP as responsiveheight, responsiveFont,
  widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";
import { Spacer, Wrapper, Text, Image } from "../../components"
import { Icon } from "@rneui/base";


const Videos = ({ selection, data, OnVideoPress, showtenvideo, headingone, headingtwo, staricon }) => {
  const navigation = useNavigation();




  const [selectedicon, setSelectedIcon] = useState(false);




  useEffect(() => {
    setSelectedIcon(selection);
  }, [selection]);






  const [press, setpress] = useState(Array(data.length).fill(true))
  const [slectedvideo, setselectedvideo] = useState(Array(data.length).fill(false))


  const handleselectedvideo = (index) => {
    const newvideoselected = [...slectedvideo]
    newvideoselected[index] = !newvideoselected[index]
    setselectedvideo(newvideoselected)
  }



  const handlechallenges = (item, index) => {

    if (OnVideoPress) {
      OnVideoPress(item, index)
    }
    else {
      navigation.navigate("Pressvideo", { item, index });
    }
  };

  const handlePress = (index) => {
    const newselected = [...press]

    newselected[index] = !newselected[index]
    setpress(newselected)

  }

  return (
    <Wrapper style={{ marginLeft: selectedicon ? responsivewidth(0) : responsivewidth(4) }}>
     
      {data.map((item, index) => (
        <Wrapper isRowdirection isMarginHorizantalSmallPlus key={item.id.toString()}  >
          {selectedicon ? (
            <TouchableOpacity
              onPress={() => handlePress(index)}
              style={[
                appstyle.selectedvideoiconview,
                {
                  backgroundColor: press[index] ? colour.white : colour.darkpink,
                },
              ]}
            >
              {press[index] ? null : <Icon name="check" type="material" size={responsiveFont(15)} color={colour.white} />}
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity style={appstyle.VideoView} onPress={() => handlechallenges(item, index)}>
            <Wrapper isRowdirection isJustifySpaceBetween  >
              <Wrapper isMarginLeftSmallplus >
                {item.headingtwo ? <Spacer issmallplus /> : <Spacer isregular />}

                <Text isPopinMedMed isBlack>{item.headingone}</Text>
                {
                  item.headingtwo && (
                    <Text isPopinMedMed isBlack>{item.headingtwo}</Text>
                  )
                }
                {!item.headingtwo && <Spacer issmall />}
                <Wrapper isRowdirection isAligncenter>
                  <Image source={images.time} isClockImage />
                  <Spacer horizantal isxtiny />
                  <Text isLeagueTiny isBlack>50 Minutes</Text>
                  {
                    showtenvideo && (
                      <View style={{ flexDirection: "row" }}>
                        <Spacer horizantal istiny />
                        <Wrapper isTenVideoView >
                          <Icon name="play-arrow" type="material" size={responsiveFont(8)} color={colour.white} />
                        </Wrapper>
                        <Spacer horizantal isxtiny />
                        <Text isLeagueTiny isBlack>10 Videos</Text>

                      </View>
                    )
                  }



                </Wrapper>
                {item.headingtwo ? <Spacer istiny /> : <Spacer issmall />}
                < >
                  <Text isPopinRegTinyminus isDarkSilver>The lower abdomen and hips are</Text>
                  <Text isPopinRegTinyminus isDarkSilver>the most difficult areas of the..</Text>
                </>
              </Wrapper>

              <>
                <ImageBackground source={item.workout} style={appstyle.Videoimagecontainer} imageStyle={{ borderRadius: responsivewidth(6) }}>

                  {item.play ? (
                    <Wrapper isPLayIconView >
                      <Icon name="play-arrow" type="material" size={responsiveFont(25)} color={colour.white} />
                    </Wrapper>
                  ) : (
                    <Icon name="lock" type="material" size={responsiveFont(30)} color={colour.white} />
                  )}

                  {
                    staricon && (
                      <TouchableOpacity onPress={() => handlePress(index)} style={appstyle.stariconview}>
                        <Icon
                          name="star"
                          type="material"
                          size={responsiveFont(22)}
                          color={index === 0 ? press[index] ? colour.redstar : colour.parrot : press[index] ? colour.white : colour.parrot}
                        />
                      </TouchableOpacity>
                    )
                  }
                </ImageBackground>
              </>
            </Wrapper>
          </TouchableOpacity>
        </Wrapper>
      ))}




    </Wrapper>
  );
};



export default Videos;
