import React, { useState } from "react";
import {  colour } from "../../../services"; 
import { useNavigation } from "@react-navigation/native";
import Modal from "react-native-modal"
import { Success, Workoutcomponent, Button, Heading, Text, Wrapper, Spacer } from "../../../components";

const EditWorkouts = () => {
    const navigation = useNavigation();


    const [updatedmodal, setupdatedmodal] = useState(false)
    const handleupdated = () => {

        navigation.navigate("Account")
        setupdatedmodal(false)
    }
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
        <Wrapper isflex1 isBgWhite >
            <Heading heading={"Step 3 of 3"} onPress={() => navigation.goBack()} />
            <Wrapper isAligncenter>
                <Spacer isxlarge />
                <Text ish1>Your Favourite Workout</Text>
            </Wrapper>
            <Workoutcomponent data={workoutsentry} handlepress={handlepress} selected={selected} />
            <Button name={"Update Goals & info"} morepadding={true} color={colour.white} bgcolor={"gradient"} onpress={() => setupdatedmodal(true)} />
            <Spacer isxxlarge />
            <Spacer isxlarge />
            <Modal isVisible={updatedmodal} animationInTiming={800} style={{ margin: 0 }}>
                <Success name={'Your goals and info has been updated successfully!'} onpress={handleupdated} />
            </Modal>

        </Wrapper>
    )
}


export default EditWorkouts