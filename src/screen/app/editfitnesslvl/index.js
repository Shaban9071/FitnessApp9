import React, { useState } from "react";
import { Button, FitnessComponent, Heading,Spacer,Text,Wrapper } from "../../../components";
import {  colour } from "../../../services";
import { useNavigation } from "@react-navigation/native";
 

const EditFitnesslevel = () => {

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

        <Wrapper isflex1 isBgWhite>
            <Heading heading={"Step 2 of 3"} onPress={() => navigation.goBack()} />
            <Wrapper isAligncenter >
                <Spacer isxlarge/>
                <Text ish1>Your Fitness Level</Text>
            </Wrapper>
            <FitnessComponent handlepress={handlepress} selected={selected} data={level} />
          <Spacer ismedium/>
                <Button name={"Next"} color={colour.white} bgcolor={"gradient"} onpress={() => navigation.navigate("editworkout")} />
        </Wrapper>
    )
}

export default EditFitnesslevel;