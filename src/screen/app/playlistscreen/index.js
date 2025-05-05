import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useState } from "react";
import { TouchableOpacity, } from "react-native"
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import { colour, images } from "../../../services";
import Modal from "react-native-modal"
import { Videos, Button, Success, Heading, Wrapper, Text, ScrollView, Spacer } from "../../../components";


const Playlistscreen = () => {
    const navigation = useNavigation()

    const route = useRoute()

    const { index } = route.params;

    const workouts = [
        { id: 1, workout: images.squat1, play: true, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 2, workout: images.jumpingjack2, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 3, workout: images.backwardlunge3, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 4, workout: images.squat4, play: true, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 5, workout: images.jumpingjack5, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 6, workout: images.squat6, play: true, headingone: "Split Strenght", headingtwo: "Training" },
    ];

    const [selection, setselection] = useState(false)
    const [deletedmodal, setdeletedmodal] = useState(false)

    const handleclosemodal = () => {
        setdeletedmodal(false)
        setselection(false)
    }

    return (
        <Wrapper isflex1 isBgWhite >
            <Heading heading={index === 0 ? "Playlist 1" : "Playlist 2"} iconname={false} onPress={() => navigation.goBack()} />
            {
                selection ? <Wrapper isMarginLeftReg isMarginVerRegular>
                    <Text isLatoBoldxL isBlack>Delete Videos</Text>
                </Wrapper> : <Wrapper isRowdirection isJustifySpaceBetween isMarginHorizantalMed isMarginVerRegular>

                    <Text isLatoBoldxL isBlack >Videos</Text>
                    <TouchableOpacity>
                        <Icon name="trash-can-outline" size={25} color={colour.redstar} onPress={() => setselection(true)} />
                    </TouchableOpacity>

                </Wrapper>
            }

            <ScrollView >
                <Videos selection={selection} data={workouts || []} staricon={true} />
            </ScrollView>


            {
                selection && (
                    <Wrapper   >
                        <Spacer isregular />
                        <Button
                            name={"Delete"}
                            bgcolor={"gradient"}
                            color={colour.white}
                            onpress={() => setdeletedmodal(true)}
                        />
                        <Spacer issmallplus />
                    </Wrapper>
                )
            }

            <Modal isVisible={deletedmodal} style={{ margin: 0 }} animationInTiming={800}>
                <Success name={"Video deleted successfully!"} onpress={handleclosemodal} />
            </Modal>
        </Wrapper>


    )
}

export default Playlistscreen;