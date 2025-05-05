import React from "react";
import { TouchableOpacity } from "react-native"
import { appFonts, boxGradient, colour } from "../../services";
import {
    heightPercentageToDP as responsiveheight, responsiveFont,
    widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";
import { Spacer, Text, Wrapper } from "../../components";
import LinearGradient from "react-native-linear-gradient";




const MonthModal = ({ data, background, selection, setSelection }) => {
    const handlePress = (index) => {
        const updated = [...selection];
        updated[index] = !updated[index];
        setSelection(updated);
    };

    const Monthlyday = ({ item, index }) => (
        <TouchableOpacity onPress={() => handlePress(index)} style={{ marginLeft: responsivewidth(1.5)  }}>
            <LinearGradient
                colors={boxGradient.colors}
                start={boxGradient.start}
                end={boxGradient.end}
                style={{ padding: selection[index] ? 1 : 1, borderRadius: responsivewidth(3) }}
            >
                <Wrapper isFiltercontainer isBgWhite={!selection[index]}>

                    <Text isLatoBoldSmall isBlack={!selection[index]} iswhite={selection[index]} >Day</Text>
                    <Text isLatoBoldSmall isBlack={!selection[index]} iswhite={selection[index]}>{item.day}</Text>
                </Wrapper>
            </LinearGradient>
            <Spacer issmallplus />

        </TouchableOpacity>
    );

    return (
        <Wrapper isMonthDayView style={

            {
                backgroundColor: background,
                height: data.length <= 7 ? responsiveheight(5) : responsiveheight(28), // 🧠 Dynamic height
                paddingVertical: background ? responsiveheight(1) : 0,
                paddingHorizontal: responsivewidth(1),
             
            }
        }>
            {data.map((item, index) => <Monthlyday key={item.day} item={item} index={index} />)}
        </Wrapper>
    );
};


export default MonthModal;