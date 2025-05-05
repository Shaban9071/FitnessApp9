import React, { useState } from "react";
import { colour, images } from "../../../services";
import { useNavigation } from "@react-navigation/native";
import { Videos, Button, Weeks, Homeheading, Spacer, Text } from "../../../components";
import Wrapper from "../../../components/wrapper";

const Schedule = () => {
    const navigation = useNavigation()
    const [addedvideo, setaddedvideo] = useState(false)




    const firstvideo = [
        { id: 1, workout: images.squat1, play: true, headingone: "Split Strenght", headingtwo: "Training" }
    ]

    const secondvideo =
        [{ id: 2, workout: images.jumpingjack2, play: false, headingone: "Split Strenght", headingtwo: "Training" }]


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

    const handlepress = () => {
        if (addedvideo === false) {
            setaddedvideo(true)
        } else {
            navigation.navigate("ScheduleWorkout", { Month: false, headingname: "Workout Challenges" })
        }
    }



    return (
        <Wrapper isBgWhite isflex1  >
            <Homeheading />
            <Spacer issmallplus />
            <Wrapper  >
                <Wrapper isMarginLeftMedium>
                    <Text isLatoBoldReg isBlack>July 2022</Text>
                </Wrapper>
                <Weeks
                    daysData={days}
                    selectedDayIndex={selectedindex}
                    onPressDay={handleDayPress}
                />
                <Spacer isregular />
                {
                    addedvideo ? null : <Wrapper isMarginLeftMedium>
                        <Text isLatoBoldReg isBlack>Upcoming Workout Plan</Text>
                        <Spacer issmall />
                    </Wrapper>
                }
                <Videos data={firstvideo} OnVideoPress={handlepress} />
                {
                    addedvideo ? <Videos data={secondvideo} OnVideoPress={handlepress} /> : null
                }
                <Button name={"Schedule Workouts"} color={colour.white} bgcolor={"gradient"} onpress={() => navigation.navigate("Search", { choosed: true })} />
            </Wrapper>
        </Wrapper>
    )
}



export default Schedule;