import React, { useState } from "react";
import {   colour, images } from "../../../services";
 import { useNavigation } from "@react-navigation/native";
import { GoalsComponent, Button, Text, Heading, Spacer,Wrapper } from "../../../components";
 


const Goals = () => {

    const navigation = useNavigation();

    const goal = [
        { id: 1, name: 'Fitness', image: images.fitness },
        { id: 2, name: 'Strength', image: images.strenght },
        { id: 3, name: 'Stability', image: images.stability },
        { id: 4, name: 'Flexibility', image: images.flexibility },
        { id: 5, name: 'Fat Loss', image: images.fatloss },
    ];

    const [selected, setSelected] = useState(Array(goal.length).fill(false));

    const handlePress = (index) => {
        const newSelected = [...selected];
        newSelected[index] = !newSelected[index];
        setSelected(newSelected);
    };


    return (
        <Wrapper isflex1>
            <Heading heading={"Step 1 of 3"} onPress={() => navigation.goBack()} />
            <Spacer isxlarge />
            <Wrapper isAligncenter>
                <Text ish1 >Your Goals</Text>
            </Wrapper>
            <GoalsComponent data={goal} selected={selected} handlePress={handlePress} />
            <Spacer ismedium />
            <Button name={"Next"} color={colour.white} bgcolor={"gradient"} onpress={() => navigation.navigate("fitnesslevel")} />
            <Spacer issmallplus />
            <Button name={"Skip"} color={colour.blue} onpress={() => navigation.navigate('app')} />

        </Wrapper>
    )
}



export default Goals;