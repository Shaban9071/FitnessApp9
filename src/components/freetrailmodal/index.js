import React, { useState } from "react";
import Modal from "react-native-modal"
import { colour } from "../../services";
import { useNavigation } from "@react-navigation/native";
import { Wrapper, Spacer, AboutsModal, Success, Button, Subscriptiontrail, Minibutton, Text, TextInputs } from "../../components";
const FreetrailModal = ({ close, onpress }) => {
    const navigation = useNavigation();

    const [paymodal, setpaymodal] = useState(false)

    const trails = [
        { name: "7 days free trail for new members/", name2: "$19.99/", name3: "month" },
        { name2: "$109.99/", name3: "6months" },
        { name2: "$199.99/", name3: "12months" },]


    const [Showaboutmdal, setshowaboutmodal] = useState(false)
    const handlecontinue = () => {
        navigation.navigate('app')
        setpaymodal(false)
        close()
    }
    const handleaboutmodal = () => {
        close()
        setshowaboutmodal(false)
    }

    return (

        <Wrapper isFreeTrailmodalView>
            <Spacer isxlarge />
            <Wrapper isMarginLeftxl>
                <Text ish7>Start Free Trail</Text>
                <Spacer issmall />
                <Minibutton name={"7 days trail"} extramin={true} />
            </Wrapper>
            <Spacer issmallplus />
            <Spacer isxlarge />
            <Subscriptiontrail data={trails} onPress={() => setshowaboutmodal(true)} selectionicon={true} />
            <Modal isVisible={Showaboutmdal} animationInTiming={800} style={{ margin: 0 }}>
                <AboutsModal closemodal={handleaboutmodal} />
            </Modal>
            <Spacer issmall />
            <Wrapper isAligncenter>
                <TextInputs
                    uppertext={"Payment-Method"}
                    placeholder={"**** ****0582 5466"}
                    icon={true}
                    firsticon={"chevron-right"}
                    secondicon={"chevron-down"}
                    type={"feather"}
                    noTouchable={true}

                />
            </Wrapper>

            <Spacer ismedium />
            <Button name={"Pay Now"} bgcolor={"gradient"} color={colour.white} onpress={() => setpaymodal(true)} />
            <Modal isVisible={paymodal} style={{ margin: 0 }}>
                <Success name={"You have purchased the subscription succesfully!"} onpress={handlecontinue} />
            </Modal>
            <Spacer issmall />
            <Button name={"Cancel"} bgcolor={"white"} color={colour.blue} border={true} onpress={() => close(false)} />
        </Wrapper>


    )
}

export default FreetrailModal;