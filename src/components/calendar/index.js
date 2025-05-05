import React from "react";
import { TouchableOpacity } from "react-native";
import { Calendar } from "react-native-calendars";
import moment from "moment";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/FontAwesome6";
import { colour, buttonGradient, appstyle } from "../../services";
import { Wrapper, Spacer, Text } from "../../components";

const CustomCalendar = ({
  currentDate,
  onDateChange,
  onNextMonth,
  onPrevMonth,
  onIncreaseYear,
  onDecreaseYear,
  isMonthly = false,
  oneday
}) => {
  const highlightDays = Array.from({ length: isMonthly ? 29 : 6 }, (_, i) =>
    moment(currentDate).clone().add(i + 1, "days").format("YYYY-MM-DD")
  );

  const selectedDate = moment(currentDate).format("YYYY-MM-DD");

  return (
    <Calendar
      key={currentDate}
      current={currentDate}
      onDayPress={(day) => onDateChange(day.dateString)}
      hideArrows
      hideDayNames
      hideExtraDays
      firstDay={1}
      style={appstyle.CalendarStyle}
      theme={{ backgroundColor: "transparent", calendarBackground: "transparent" }}
      renderHeader={() => (


        <Wrapper isflex1>
          <Wrapper isRowdirection isJustifySpaceBetween isMarginHorizantalSmall>
            <Wrapper isCalenderMonthWraper>
              <Wrapper isMarginRightSmall>
                <Text isPopinSBSmallMed isBlue>{moment(currentDate).format("MMMM YYYY")}</Text>
              </Wrapper>
              <Wrapper isMarginHorizantalTiny>
                <TouchableOpacity onPress={onIncreaseYear}>
                  <Icon name="chevron-up" size={13} color={colour.blue} />
                </TouchableOpacity>
                <TouchableOpacity onPress={onDecreaseYear} style={{ gap: 80 }}>
                  <Icon name="chevron-down" size={13} color={colour.blue} />
                </TouchableOpacity>
                <Spacer istiny />
              </Wrapper>
            </Wrapper>

            <Wrapper isCalenderArrowView>
              <TouchableOpacity onPress={onPrevMonth}>
                <Icon name="arrow-left-long" size={18} color={colour.blue} />
              </TouchableOpacity>
              <TouchableOpacity onPress={onNextMonth}>
                <Icon name="arrow-right-long" size={18} color={colour.blue} />
              </TouchableOpacity>
            </Wrapper>
          </Wrapper>

          <Wrapper isCalenderWeekRow>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <Text key={i} isWeekDayText>{d}</Text>
            ))}
          </Wrapper>
        </Wrapper>
      )}
      dayComponent={({ date }) => {
        const isSelected = date.dateString === selectedDate;
        const isInRange = highlightDays.includes(date.dateString);

        return (
          <TouchableOpacity
            onPress={() => onDateChange(date.dateString)}
            style={appstyle.dayTouchable}
          >
            {isSelected ? (
              <LinearGradient
                colors={buttonGradient.colors}
                start={buttonGradient.start}
                end={buttonGradient.end}
                style={appstyle.CalendergradientDay}
              >
                <Text iswhite isDmMed>{date.day}</Text>
              </LinearGradient>
            ) : oneday ? <Wrapper isCalenderGradientBorderInner>
              <Text isBlue isDmMed>{date.day}</Text>
            </Wrapper>
              : isInRange ? (
                <LinearGradient
                  colors={buttonGradient.colors}
                  start={buttonGradient.start}
                  end={buttonGradient.end}
                  style={appstyle.CalenderGradientBorderInner}
                >
                  <Wrapper isCalenderGradientBorderInner>
                    <Text isBlue isDmMed>{date.day}</Text>
                  </Wrapper>
                </LinearGradient>
              ) : (
                <Wrapper isCalenderDefaultDay>
                  <Text isBlue isDmMed>{date.day}</Text>
                </Wrapper>
              )}
          </TouchableOpacity>
        );
      }}
    />
  );
};


export default CustomCalendar;
