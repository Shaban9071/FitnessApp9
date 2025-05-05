import React from "react";
import { colour, images } from "../../services";
import Button from "../button";
import Wrapper from "../wrapper";
import { Spacer, Text, Image } from "../../components";
import { useNavigation } from "@react-navigation/native";



const CancleSuccessfully = ({ closemodal }) => {
    const navigation = useNavigation();
    return (
        <Wrapper isSuccessCancelModal>
            <Image source={images.check} isCanclesuccesImage />
            < Wrapper isAligncenter>
                <Text isRedBoldLarge textcolor  >Your subscription </Text>
                <Spacer istiny />
                <Text isRedBoldh1 isDarkPink>$199.99/ 12months</Text>
                <Text isRedBoldLarge textcolor  >has been cancelled succesfully!</Text>
            </Wrapper>
            <Spacer isregular />
            <Button name={'Continue'} bgcolor={'gradient'} color={colour.white} morepadding={true} onpress={() => navigation.navigate("auth", { screen: "subscription" })} />
            <Spacer issmall />
            <Button name={'Cancel'} bgcolor={'white'} border={true} color={colour.blue} morepadding={true} onpress={closemodal} />
        </Wrapper>
    )
}



export default CancleSuccessfully;