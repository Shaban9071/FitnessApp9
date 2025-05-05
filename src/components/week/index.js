import React from "react";
import { TouchableOpacity } from "react-native";
import LinearGradient from 'react-native-linear-gradient';
import { appstyle, boxGradient} from "../../services";
import { Spacer, Text, Wrapper } from "../../components";


const Weeks = ({ daysData, selectedDayIndex, onPressDay }) => {
  return (
    <>
      <Spacer issmallplus />
      < Wrapper isRowdirection isJustifycenter>
        {
          daysData.map((item, index) => (
            <TouchableOpacity key={item.id} onPress={() => onPressDay(index)}>
              {
                selectedDayIndex === index ? (
                  <Wrapper isAligncenter >
                    <LinearGradient
                      colors={boxGradient.colors}
                      end={boxGradient.end}
                      start={boxGradient.start}
                      style={appstyle.weekcontainer}
                    >
                      <Text isLatoSemiBoldReg iswhite>{item.name}</Text>
                      <Text isLatoSemiBoldReg iswhite>{item.date}</Text>
                    </LinearGradient>
                    <LinearGradient
                      colors={boxGradient.colors}
                      end={boxGradient.end}
                      start={boxGradient.start}
                      style={appstyle.GradientDot}
                    />
                  </Wrapper>
                ) : (

                  <Wrapper isBoaderWxxTiny isBoadersilver isWeekView>
                    <Text isLatoSemiBoldReg textcolor>{item.name}</Text>
                    <Text isLatoSemiBoldReg textcolor>{item.date}</Text>
                  </Wrapper>

                )
              }
            </TouchableOpacity>
          ))
        }
      </Wrapper>
    </>
  );
};



export default Weeks;
