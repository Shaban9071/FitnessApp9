import React from "react";
import { useNavigation } from "@react-navigation/native";
import { colour } from "../../../services";
import { TextInputs, Agreebox, Text, Clickable, Button, Heading, Wrapper, ScrollView, Spacer } from "../../../components";


const Createaccount = () => {
    const navigation = useNavigation();
    return (

        <Wrapper isflex1>
            <Heading heading={"Create Account"} onPress={() => navigation.goBack()} />
            <ScrollView>
                <Spacer ismedium />
                <Wrapper isAligncenter>
                    <Text ish1>Become a Member!</Text>
                    <Spacer issmallplus />
                    <Text ish4>Barlates Bite Size</Text>
                    <Text ish4>Access Free Videos</Text>
                    <Spacer isregular />
                    < Wrapper isAligncenter>
                        <TextInputs uppertext={"Full name"} placeholder={"Type here..."} />
                        <TextInputs uppertext={"Email Address"} placeholder={"example@email.com"} />
                        <TextInputs uppertext={"Password"} placeholder={"minimum 8 characters"} icon={true} 
                         type={"feather"}
                         firsticon={ "eye-off"}
                         secondicon={"eye"}
                        
                        />
                        <TextInputs uppertext={"Confirm Password"} placeholder={"minimum 8 characters"} icon={true} 
                         type={"feather"}
                         firsticon={ "eye-off"}
                         secondicon={"eye"}
                        
                        />

                    </Wrapper>
                </Wrapper>
                <Wrapper isCreatecheckbox>
                    <Agreebox />
                    <Text isRedMedTiny textcolor>Accept</Text>
                    <Spacer horizantal isxtiny />
                    <Wrapper>
                        <Clickable name={"Term of use ."} color={colour.blue} />
                        <Wrapper isline />
                    </Wrapper>
                </Wrapper>
                <Spacer islarge />
                <Button name={"Create Account"} bgcolor={"gradient"} color={colour.white} onpress={() => navigation.navigate("goals")} />
                <Spacer ismedium />
                <Wrapper isAligncenter>
                    <Text isRedMedsmall textcolor>Already have an account?</Text>
                    <Button name={"Login"} color={colour.black} onpress={() => navigation.navigate("loginscreen")} />
                </Wrapper>
                <Spacer issmall />
            </ScrollView>
        </Wrapper>


    )
}
export default Createaccount;