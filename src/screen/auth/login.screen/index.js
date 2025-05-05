import React from 'react';
import {  colour, images } from '../../../services';
import { useNavigation } from '@react-navigation/native';
import { Agreebox, Button, Clickable, Spacer, Text, TextInputs, ScrollView, Wrapper,Image } from '../../../components';





const LoginScreen = () => {

    const navigation = useNavigation()


    return (
        <ScrollView>
            <Wrapper isAligncenter>
                <Spacer isxxlarge />
                <Image source={images.loginlogo}  isLoginLogo />
                <Text ish2>Feel The Burn See The Changes</Text>
                <Spacer islarge />
                <Text ish1>Login to your account</Text>
                <Spacer issmall />
                <Text ish3>Enter your email address and password</Text>
            </Wrapper>
            <Spacer isregular />
            <Wrapper isAligncenter>
                <TextInputs placeholder={"example@email.com"}     uppertext={"Email Address"}/>
                <TextInputs icon={true} placeholder={"minimum 8 characters"} uppertext={"Password"} 
                    type={"feather"}
                    firsticon={ "eye-off"}
                    secondicon={"eye"}
                
                />
                <Spacer istiny />
                <Wrapper islogincheckbox>
                    <Wrapper isAligncenter isRowdirection>
                        <Agreebox />
                        <Text isRedMedTiny textcolor>Remember Me</Text>
                    </Wrapper>
                    <Spacer horizantal isXxxlarge />
                    <Clickable size={10} color={colour.blue} name={"Forget password?"} />
                </Wrapper>
                <Spacer isxlarge />
                <Button name={"Login"} color={colour.white} bgcolor={"gradient"} />
                <Spacer islarge />
                <Wrapper isAligncenter>
                    <Text isRedMedsmall textcolor>Don't have an account?</Text>
                </Wrapper>
                <Button name={"Create an Account"} color={colour.textcolour} onpress={() => navigation.navigate("createaccount")} />
                <Spacer issmall />
            </Wrapper>

        </ScrollView>
    )
}



export default LoginScreen;
