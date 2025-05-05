import React, { useState } from "react";
import { StyleSheet, View } from "react-native"
import { useResponsive, responsiveFont, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-hook";
import { appFonts, colour } from "../../services";
import Button from "../button";
import Modal from "react-native-modal"
import CancleSuccessfully from "../canclesuccessfully";
import { Spacer, Subscriptiontrail, Text } from "../../components";
import Wrapper from "../wrapper";


const Canclesubscription = ({ closemodal }) => {

    const [successfullycanclemodal, setsuccesfullycanclemodal] = useState(false)


    const currentsub = [
        { name2: "$199.99/", name3: "12months" },
    ]


    const handlesuccesscancle = () => {
        setsuccesfullycanclemodal(false)
        closemodal()
    }

    return (
        <Wrapper isCancleSubModal>
             <Spacer ismedium />
                <Text isBlack isRedBoldLarge>Are u sure you want to cancle</Text>
             
           
            <Subscriptiontrail data={currentsub} />

            <Text isBlack isRedBoldLarge>subscription?</Text>

            <Spacer isregular />

            <Button name={'Yes'} bgcolor={"gradient"} color={colour.white} morepadding={true} onpress={() => setsuccesfullycanclemodal(true)} />
            <Modal isVisible={successfullycanclemodal} style={{ margin: 0 }} animationInTiming={800}>
                <CancleSuccessfully closemodal={handlesuccesscancle} />
            </Modal>
            <Spacer issmall />
            <Button name={'No'} color={colour.blue} bgcolor={'white'} border={true} morepadding={true} onpress={() => closemodal(false)} />
        </Wrapper>
    )
}
  
export default Canclesubscription;