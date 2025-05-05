import React, { useState } from "react";
import {  colour, images } from "../../../services";
import { useNavigation } from "@react-navigation/native";
import Modal from "react-native-modal"
import { FreetrailModal, AboutsModal,  Button, Text, Minibutton, Subcriptioncontent, Subscriptiontrail, Heading, Wrapper, Spacer } from "../../../components";

const Subcription = () => {
    const navigation = useNavigation();


    const plan = [
        { id: 1, name: "500+ Exclusive", name2: "Videos", image: images.video },
        { id: 2, name: "Challenges", image: images.challenge },
        { id: 3, name: "Calenders", image: images.calender },
        { id: 4, name: "Chats &", name2: "More", image: images.chat }];


    const trails = [
        { name: "7 days free trail for new members/", name2: "$19.99/", name3: "month" },
        { name2: "$109.99/", name3: "6months" },
        { name2: "$199.99/", name3: "12months" },]




    const [aboutsmodal, setaboutsmodal] = useState(false)
    const [trailmodal, settrailmodal] = useState(false)

    return (
        <Wrapper isflex1>
            <Heading heading={"Subscription Plan"} onPress={() => navigation.goBack()} iconname={true} />
            <Spacer isregular />
            <Wrapper isAligncenter>
                <Text ish6>Join to Access</Text>
                <Spacer issmall/>
                <Text ish7>EXCLUSIVE CONTENT</Text>
            </Wrapper>
            <Spacer isregular/>
            <Subcriptioncontent data={plan} onPress={() => setaboutsmodal(true)} />
            <Wrapper isText1view>
                <Wrapper isPaddingVerticalSmall>
                    <Text isRedxBoldsmall iswhite>Free 7 days trail for all new members</Text>
                </Wrapper>
            </Wrapper>
            <Subscriptiontrail onPress={() => setaboutsmodal(true)} data={trails} selectionicon={true} />
            <Wrapper isMinibuttonview>
                <Minibutton name={"More info"} onPress={() => setaboutsmodal(true)} />
                <Modal isVisible={aboutsmodal} style={{ margin: 0 }} animationInTiming={800}>
                    <AboutsModal closemodal={() => setaboutsmodal(false)} />
                </Modal>
                <Minibutton name={"Start Free trail"} bgcolor={"pink"} onPress={() => settrailmodal(true)} />
                <Modal isVisible={trailmodal} animationInTiming={800}>
                    <FreetrailModal close={() => settrailmodal(false)} />
                </Modal>
            </Wrapper>
            <Spacer issmallplus />
            <Button name={"or Access free Content"} bgcolor={"skyblue"} color={colour.black} onpress={() => navigation.navigate('app', { screen: "Search" })} />
        </Wrapper>



    )
}

export default Subcription;