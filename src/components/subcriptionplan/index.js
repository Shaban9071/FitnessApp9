import React, { useState } from "react";
import {
   TouchableOpacity
} from "react-native"

import { useResponsive, responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-hook";
import LinearGradient from "react-native-linear-gradient";
import { appstyle, colour } from "../../services";

import { Spacer, Text, Wrapper } from "../../components";
import { Icon } from "@rneui/base";
const Subscriptiontrail = ({ onPress, data, selectionicon }) => {


  const [selectedindex, setselectedindex] = useState(0)
  const handlepress = (index) => {
    setselectedindex(index)
    if (onPress) {
      onPress(index)
    }
    console.log(selectedindex)
  }



  return (
    <Wrapper isAligncenter >

      {data.map((item, index) => (
        <Wrapper key={index.toString()} isMarginVerSmall>
          <LinearGradient
            colors={selectedindex === index ? [colour.darkpink, colour.darkpink] : [colour.darkpink, colour.darkskyblue]}
            end={{ x: 0, y: 0 }}
            start={{ x: 0, y: 1 }}
            style={appstyle.PlanlinearView}
          >
            <TouchableOpacity
              onPress={() => handlepress(index)}
              style={[
                appstyle.PlanView,
                { backgroundColor: selectedindex === index ? colour.darkpink : colour.white },
              ]}
            >
              <Wrapper isAligncenter>
                <Wrapper isMarginLeftxl>

                  {item.name && (
                    <Text isPopinMedSmall style={{ color: selectedindex === index ? colour.white : colour.black }}>
                      {item.name}
                    </Text>
                  )}
                  <Spacer istiny />

                </Wrapper>
                <Wrapper isRowdirection isAligncenter>
                  {item.name && (
                    <Text isPopinMedSmall style={

                      {
                        color: selectedindex === index ? colour.white : colour.black, left: responsivewidth(9)
                      }
                    }>
                      then
                    </Text>
                  )}
                  <Text isPopinBoldMed style={{
                    marginLeft: item.name ? responsivewidth(10) : responsivewidth(24),
                    color: selectedindex === index ? colour.white : colour.black
                  }}>
                    {item.name2}
                  </Text>
                  <Text isPopinBoldReg style={{ color: selectedindex === index ? colour.white : colour.black }}>
                    {item.name3}
                  </Text>
                </Wrapper>
              </Wrapper>
              {
                selectionicon && (

                  <TouchableOpacity
                    style={[
                      appstyle.Planicon,
                      {
                        backgroundColor: selectedindex === index ? colour.white : 'transparent',
                        borderColor: selectedindex === index ? colour.white : colour.bordersilver,
                      }
                    ]}
                  >
                    {selectedindex === index && (
                      <Icon type="MaterialIcons" name="check" size={12} color={colour.skyblue} />
                    )}
                  </TouchableOpacity>
                )
              }
            </TouchableOpacity>
          </LinearGradient>
        </Wrapper>
      ))}

    </Wrapper>
  )
}


export default Subscriptiontrail;