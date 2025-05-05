import React, { useState } from "react";
import { colour } from "../../../services";
import { heightPercentageToDP as responsiveheight } from "react-native-responsive-hook";
import { useNavigation } from "@react-navigation/native";
import { Workoutcomponent, Button, Text, Heading, Wrapper, Spacer } from "../../../components";

const Workouts = () => {
    const navigation = useNavigation();
    const workoutsentry = [
        { id: 1, name: "Pilates" },
        { id: 2, name: "Barre" },
        { id: 3, name: "Cardio Sculpt" },
        { id: 4, name: "Streching" },
        { id: 5, name: "Cardio" },
        { id: 6, name: "Functional", name2: "Training" },
        { id: 7, name: "Chair Workouts" },
        { id: 8, name: "Mat Workouts" },
        { id: 9, name: "Strenght", name2: "Training" },
        { id: 10, name: "Walking", name2: "Workouts" },

    ]

    const [selected, setselected] = useState(Array(workoutsentry.length).fill(false))
    const handlepress = (index) => {
        const newselected = [...selected]
        newselected[index] = !newselected[index]
        setselected(newselected)
    }


    return (
        <Wrapper isflex1>
            <Heading heading={"Step 3 of 3"} onPress={() => navigation.goBack()} />
            <Spacer isxlarge />
            <Wrapper isAligncenter>
                <Text ish1>Your Workout</Text>
            </Wrapper>
            <Workoutcomponent data={workoutsentry} handlepress={handlepress} selected={selected} />

            <Button name={"Get Started"} color={colour.white} bgcolor={"gradient"} onpress={() => navigation.navigate("subscription")} />
            <Spacer isxxlarge />
            <Spacer isxlarge />


        </Wrapper>
    )
}


export default Workouts