import React, { useState } from "react"; 
import {  colour } from "../../../services";
import { useNavigation } from "@react-navigation/native";
import { FitnessComponent, Heading, Text, Button, Wrapper, Spacer } from "../../../components";
const Fitnesslevel = () => {

    const navigation = useNavigation();
    const level = [
        {
            id: 1, name: "Beginner"
        },
        { id: 2, name: "Intermediate" },
        { id: 3, name: "Advanced" },
    ]

    const [selected, setselected] = useState(Array(level.length).fill(false))
    const handlepress = (index) => {
        const newselected = [...selected]
        newselected[index] = !newselected[index]
        setselected(newselected)
    }


    return (

        <Wrapper isflex1>
            <Heading heading={"Step 2 of 3"} onPress={() => navigation.goBack()} />
            <Spacer isxlarge />
            < Wrapper isAligncenter>
                <Text ish1>Your Fitness Level</Text>
            </Wrapper>
            <FitnessComponent handlepress={handlepress} selected={selected} data={level} />
            <Spacer islarge />
            <Button name={"Next"} color={colour.white} bgcolor={"gradient"} onpress={() => navigation.navigate("workouts")} />
            <Spacer issmallplus />
            <Button name={"Skip"} color={colour.blue} onpress={() => navigation.navigate("app")} />
        </Wrapper>
    )
}


export default Fitnesslevel;