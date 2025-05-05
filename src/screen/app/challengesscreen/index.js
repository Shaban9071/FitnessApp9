import React, { useEffect, useState } from "react";
import { TouchableOpacity } from "react-native"
import { Heading, ScrollView, Videos, Weeks, Wrapper, Spacer, Text } from "../../../components";
import {
  heightPercentageToDP as responsiveheight, responsiveFont,
  widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";
import { appstyle, colour, images } from "../../../services";
import { useNavigation } from "@react-navigation/native";
import moment from 'moment';
import CustomCalendar from "../../../components/calendar";

const Challenges = () => {

  const navigation = useNavigation()

  const typechallenges = [{ type: "Daily", id: 1 }, { type: "Weekly", id: 2 }, { type: "Monthly", id: 3 }]

  const [challenge, setchallenge] = useState(0)

  const [heading, setHeading] = useState("Daily Challenges")


  const workouts = [
    { id: 1, workout: images.squat1, play: true, headingone: "Split Strenght", headingtwo: "Training" },
    { id: 2, workout: images.jumpingjack2, play: false, headingone: "Split Strenght", headingtwo: "Training" },
    { id: 3, workout: images.backwardlunge3, play: false, headingone: "Split Strenght", headingtwo: "Training" },
    { id: 4, workout: images.squat4, play: true, headingone: "Split Strenght", headingtwo: "Training" },
    { id: 5, workout: images.jumpingjack5, play: false, headingone: "Split Strenght", headingtwo: "Training" },
    { id: 6, workout: images.squat6, play: true, headingone: "Split Strenght", headingtwo: "Training" },
  ];




  const handlepress = (index) => {
    setchallenge(index)

  }

  useEffect(() => {
    if (challenge === 0) {
      setHeading("Daily Challenges");
    } else if (challenge === 1) {
      setHeading("Weekly Challenges");
    } else {
      setHeading("Monthly Challenges");
    }
  }, [challenge]);

  const Whatchallenge = ({ item, index }) => {
    return (
      <TouchableOpacity style={[appstyle.challengesview, { borderColor: challenge === index ? colour.darkpink : colour.bordersilver, backgroundColor: challenge === index ? colour.darkpink : 'transparent' }]} onPress={() => handlepress(index)}>
        <Text isChallengeText iswhite={challenge === index} isBlack={challenge !== index} >{item.type}</Text>
      </TouchableOpacity>
    )


  }

  const days = [
    { name: "M", id: 1, date: 11 },
    { name: "T", id: 2, date: 14 },
    { name: "W", id: 3, date: 15 },
    { name: "T", id: 4, date: 16 },
    { name: "F", id: 5, date: 16 },
    { name: "S", id: 6, date: 17 },
    { name: "S", id: 7, date: 18 },
  ];

  const [selectedindex, setselectedindex] = useState(1);

  const handleDayPress = (index) => {
    setselectedindex(index);
  };


  const [currentDate, setCurrentDate] = useState(moment().format("YYYY-MM-DD"));
  const handlePrevMonth = () => {
    const newDate = moment(currentDate).subtract(1, 'month').format("YYYY-MM-DD");
    setCurrentDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = moment(currentDate).add(1, 'month').format("YYYY-MM-DD");
    setCurrentDate(newDate);
  };

  const handleIncreaseYear = () => {
    const newDate = moment(currentDate).add(1, 'year').format("YYYY-MM-DD");
    setCurrentDate(newDate);
  };

  const handleDecreaseYear = () => {
    const newDate = moment(currentDate).subtract(1, 'year').format("YYYY-MM-DD");
    setCurrentDate(newDate);
  };


  return (
    <Wrapper isflex1 isBgWhite  >
      <Heading heading={heading} onPress={() => navigation.goBack()} />
      <ScrollView style={{ marginBottom: responsiveheight(0) }}>
        <Spacer isregular />
        <Wrapper isAligncenter isRowdirection  >
          {
            typechallenges.map((item, index) => <Whatchallenge key={item.id} item={item} index={index} />)
          }
        </Wrapper>
        {
          challenge === 0 && (
            <>
              <Spacer issmallplus />
              <Wrapper isMarginLeftMedium>
                <Text isLatoBoldReg isBlack>July 2022</Text>
              </Wrapper>
              <Spacer istiny />
              <Weeks
                daysData={days}
                selectedDayIndex={selectedindex}
                onPressDay={handleDayPress}
              />
            </>
          )
        }

        <>
          <Spacer issmallplus />

          {
            challenge === 0 && (
              <Wrapper isAligncenter isflex1 isMarginRightMedium >
                <Videos data={workouts} OnVideoPress={(item, index) => navigation.navigate("Pressvideo", { item, index })} />
              </Wrapper>
            )
          }
          {
            challenge === 1 && (

              <Wrapper isAligncenter isflex1 style={{ overflow: "visible" }}>
                <CustomCalendar
                  currentDate={currentDate}
                  onDateChange={setCurrentDate}
                  onNextMonth={handleNextMonth}
                  onPrevMonth={handlePrevMonth}
                  onIncreaseYear={handleIncreaseYear}
                  onDecreaseYear={handleDecreaseYear}
                  isMonthly={false}
                />
                <Spacer issmallplus />
                <Wrapper isAligncenter isMarginRightMedium>
                  <Videos data={workouts} OnVideoPress={() => navigation.navigate("ScheduleWorkout", { Month: false, headingname: "Weekly Challenges" })} />
                </Wrapper>
              </Wrapper>


            )
          }

          {
            challenge === 2 && (
              <Wrapper isAligncenter isflex1>

                <CustomCalendar
                  currentDate={currentDate}
                  onDateChange={setCurrentDate}
                  onNextMonth={handleNextMonth}
                  onPrevMonth={handlePrevMonth}
                  onIncreaseYear={handleIncreaseYear}
                  onDecreaseYear={handleDecreaseYear}
                  isMonthly={true}
                />


                <Spacer issmallplus />
                <Wrapper isAligncenter isMarginRightMedium>
                  <Videos data={workouts} OnVideoPress={() => navigation.navigate("ScheduleWorkout", { Month: true, headingname: "Monthly Challenges" })} />



                </Wrapper>

              </Wrapper>

            )

          }

        </>

      </ScrollView>
    </Wrapper>
  )
}


export default Challenges