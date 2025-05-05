import React  from "react";
import { TouchableOpacity } from "react-native"
import { useResponsive, responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-hook";
import { appstyle, colour } from "../../services";
import { Spacer, Text, Wrapper } from "../../components";

const FitnessComponent = ({ selected, handlepress, data }) => {



    const Conatiner = ({ index, item }) => {
        return (
            <Wrapper key={item.id} isAligncenter  >
                <Spacer isregular />
                <TouchableOpacity onPress={() => handlepress(index)} style={[appstyle.optionsview, { height: responsiveheight(12), borderColor: selected[index] ? colour.blue : colour.bordersilver, borderWidth: selected[index] ? 2 : 1 }]}>
                    <Wrapper isMarginLeftMedium>
                        <Text isDarkBlue isPopinMedReg>{item.name}</Text>
                    </Wrapper>
                </TouchableOpacity>
            </Wrapper>
        )
    }

    return (

        <Wrapper >
            <Spacer issmallplus />
            {
                data.map((item, index) => <Conatiner key={item.id} item={item} index={index} />)
            }


        </Wrapper>
    )
}

export default FitnessComponent;