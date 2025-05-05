import React, { useState } from "react";
import { StyleSheet, View, Text, Image } from "react-native"
import { appFonts, appstyle, colour, images } from "../../services";
import Button from "../button";
import Inputnumber from "../inputnumber";
import {
    heightPercentageToDP as responsiveheight,responsiveFont,
    widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import Success from "../success";
import Modal from "react-native-modal"
import { useNavigation, useRoute } from "@react-navigation/native";
import Infomodal from "../info";

const BuyModal = ({ resetclick, setupgrade }) => {
    const navigation = useNavigation()


    const [buymodal, setbuymodal] = useState(true);
    const [info, setinfo] = useState(false);
    const [purchase, setpurchase] = useState(false);

    const Moreinform = () => {
        setbuymodal(false)
        setinfo(true)


    }

    const handlepurchase = () => {
        setpurchase(false)
        setbuymodal(false)
        setinfo(false)
        resetclick();
        setupgrade(false)
    }

    const handlecontinue = () => {
        setinfo(false)
        resetclick()
        setupgrade(false)

    }
    const handlebuynow = () => {
        setbuymodal(false)
        setpurchase(true)


    }
    const handlecancle = () => {
        setupgrade(false)
        resetclick()
    }

    return (
        <View  style={{flex:1}}>
        
               <View style={{right:responsivewidth(5),top:responsiveheight(-18)}}>
               <Buy Moreinform={Moreinform} handlebuynow={handlebuynow} handlecancle={handlecancle} />
               </View>
          
            <Modal isVisible={info} style={{margin:0}} animationInTiming={800}>

                <Infomodal handlecontinue={handlecontinue} />

            </Modal>
            <Modal isVisible={purchase}  style={{margin:0}} animationInTiming={800}>
                <Success name={"You have been purchased successfully !"} onpress={handlepurchase} />
            </Modal>






        </View>

    )
}

const Buy = ({ Moreinform, handlebuynow, handlecancle }) => {
    return (<View style={appstyle.buymodalview}>
        <View style={appstyle.buymodalimgview}>
            <View style={{ flexDirection: "row" }}>
                <Image source={images.jumpingjack2} style={appstyle.buymodalimg} />
                <View style={{ marginTop: responsiveheight(1), marginLeft: responsivewidth(2) }}>
                    <Text style={appstyle.text9}>Squats</Text>
            <View style={{marginTop:responsiveheight(.5)}}>
            <Text style={appstyle.text10}>01:00</Text>
            </View>
                </View>
            </View>
            <Icon name='lock' size={20} style={{ marginRight: responsivewidth(5) }} color={colour.white} />

        </View>
 <View style={{marginTop:responsiveheight(3)}}>
 <Text style={appstyle.text11}>$5.99 to buy</Text>
 </View>
        <View style={{ marginTop: responsiveheight(3), marginBottom: responsiveheight(2) }}>
            <Button name={"More info"} bgcolor={"Dark-pink"} color={colour.white} onpress={Moreinform} />
        </View >
        <Inputnumber uppertext={"Payment Method"} placeholdertext={"032790**"} coloricon={"black"} />
        <View style={{ marginTop: responsiveheight(4), marginBottom: responsiveheight(1) }}>
            <Button name={"Buy Now"} bgcolor={"gradient"} color={colour.white} onpress={handlebuynow} />
        </View>
        <Button name={"Cancle"} bgcolor={"white"} border={colour.bordersilver} color={colour.blue} onpress={handlecancle} />
    </View>)
}








const style = StyleSheet.create({
 
    
    

})
export default BuyModal;