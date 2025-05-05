import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import Modal from "react-native-modal"
import { colour, images } from "../../../services";
import { Subscriptiontrail, Success, Text, Wrapper, ScrollView, AboutsModal, Minibutton, Button, Subcriptioncontent, Heading, Spacer, Canclesubscription } from "../../../components";

const Editsubscriptionplan = () => {
    const navigation = useNavigation();

    const [changesubmodal, setchangesubmodal] = useState(false)

    const plan = [
        { id: 1, name: "500+ Exclusive", name2: "Videos", image: images.video },
        { id: 2, name: "Challenges", image: images.challenge },
        { id: 3, name: "Calenders", image: images.calender },
        { id: 4, name: "Chats &", name2: "More", image: images.chat }];

    const [selectedindex, setselectedindex] = useState(null)

    const handlechangesubscription = (index) => {
        setselectedindex(index)
        setchangesubmodal(true)
    }

    const trails = [
        { name2: "$109.99/", name3: "6months" },
        { name2: "$199.99/", name3: "12months" },
    ]

    const currentsub = [
        { name2: "$199.99/", name3: "12months" },
    ]

    const [aboutsmodal, setaboutsmodal] = useState(false)
    const [canclesub, setcanclesub] = useState(false)

    return (
        <Wrapper isflex1 isBgWhite>
            <Heading heading={"Subscription Plan"} onPress={() => navigation.goBack()} />
            <ScrollView style={{ flex: 1 }}>
                <Spacer isregular />
                <Wrapper isAligncenter>
                    <Text ish6>Join to Access</Text>
                    <Spacer issmall />
                    <Text ish7>EXCLUSIVE CONTENT</Text>
                </Wrapper>
                <Spacer issmall />
                <Subcriptioncontent data={plan} />
                <Modal isVisible={aboutsmodal} style={{ margin: 0 }} animationInTiming={800}>
                    <AboutsModal closemodal={setaboutsmodal} />
                </Modal>
                <Wrapper isText1view>
                    <Wrapper isPaddingVerticalSmall>
                        <Text isRedxBoldsmall iswhite>Free 7 days trail for all new members</Text>
                    </Wrapper>
                </Wrapper>
                <Spacer issmallplus />
                <Wrapper isAligncenter>
                    <Text ish7>Current Subscription Plan</Text>
                    <Spacer issmallplus />
                    <Subscriptiontrail data={currentsub} />
                    <Spacer issmallplus />
                    <Button name={"Cancle Subscription"} color={colour.white} bgcolor={"darksky"} morepadding={true} onpress={() => setcanclesub(true)} />
                    <Modal isVisible={canclesub} style={{ margin: 0 }} animationInTiming={800}>
                        <Canclesubscription closemodal={() => setcanclesub(false)} />
                    </Modal>
                    <Spacer isregular />
                    <Text ish7>Switch Subcription Plan</Text>
                    <Spacer isregular />
                </Wrapper>
                <Subscriptiontrail data={trails} onPress={() => setchangesubmodal(true)} />
                <Modal isVisible={changesubmodal} style={{ margin: 0 }} animationInTiming={800}>
                    <Success name={'You have changed your subscription successfully!'} onpress={() => setchangesubmodal(false)} />
                </Modal>
                <Spacer issmall />
                <Wrapper isMinibuttonview>
                    <Minibutton name={"Subscribe"} bgcolor={"pink"} />
                    <Minibutton name={"More Info"} onPress={() => setaboutsmodal(true)} />
                </Wrapper>
                <Spacer issmall />
                <Button name={"or Access free Content"} bgcolor={"skyblue"} color={colour.black} morepadding={true} onpress={() => navigation.navigate('Search', { choosed: false })} />
                <Spacer issmall />
            </ScrollView>
        </Wrapper>
    )
}
export default Editsubscriptionplan;