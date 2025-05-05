import React from "react";
import { TouchableOpacity } from "react-native";
import { appstyle, colour } from "../../services";
import {
  responsiveFont,
  heightPercentageToDP as responsiveheight,
  widthPercentageToDP as responsivewidth,
} from "react-native-responsive-hook";
import { Wrapper, Spacer, Text } from "../../components";

const Workoutcomponent = ({ data, handlepress, selected }) => {


  const Container = ({ item, index }) => {
    return (
      <Wrapper key={item.id} isMarginVerSmall isMarginHorizantalSmall >
        <TouchableOpacity
          style={[
            appstyle.optionsview,
            {
              width: responsivewidth(40),
              borderColor: selected[index]
                ? colour.blue
                : colour.bordersilver,
              borderWidth: selected[index] ? 2 : 1,
            },
          ]}
          onPress={() => handlepress(index)}
        >
          <Wrapper isMarginHorizantalReg>
            <Text isPopinMedReg isDarkBlue>{item.name}</Text>
            {item.name2 && <Text isDarkBlue isPopinMedReg>{item.name2}</Text>}
          </Wrapper>
        </TouchableOpacity>
      </Wrapper>
    )
  }



  return (
    < Wrapper isflex1 isAligncenter>
      <Spacer isregular />
      <Wrapper isRowdirection isflexwrap isJustifycenter>
        {data.map((item, index) => (<Container key={item.id} item={item} index={index} />))}
      </Wrapper>
    </Wrapper>
  );
};


export default Workoutcomponent;
