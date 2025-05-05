import React from "react";
import {
  TouchableOpacity,
} from "react-native";
import { boxGradient, appstyle } from "../../services"; import LinearGradient from "react-native-linear-gradient";
import { Wrapper, Text, Spacer, Image } from "../../components";

const Subcriptioncontent = ({ onPress, data }) => {

  return (

    <Wrapper isJustifycenter isRowdirection>
      {data?.map((item, index) => (
        <TouchableOpacity key={index} onPress={onPress} activeOpacity={0.8}>
          <LinearGradient
            colors={boxGradient.colors}
            end={boxGradient.end}
            start={boxGradient.start}
            style={appstyle.Viewcontentcontainer}
          >
            <Wrapper isAligncenter isJustifycenter isflex1>
              <Image source={item.image} isContentImage />
              <Wrapper isBottomReg>
                <Text isRobotoRegtinyminus iswhite>{item.name}</Text>
                {item.name2 ?
                  null : (<Spacer issmallplus />)
                }
                {item.name2 && (
                  <Text isRobotoRegtinyminus iswhite isAlligncenter  >{item.name2}</Text>
                )}

              </Wrapper>
              <Spacer istiny />
            </Wrapper>
          </LinearGradient>
        </TouchableOpacity>
      ))}
    </Wrapper>

  )
};


export default Subcriptioncontent;
