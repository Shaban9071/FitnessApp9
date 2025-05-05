import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { colour } from "../../../services";
import Modal from "react-native-modal"
import { Success, Heading, Button, TextInputs ,ScrollView, Spacer,Wrapper } from "../../../components";
 
const ChangePassword = () => {
    const navigation = useNavigation();
    const [updatepassmodal, setupdatepassmodal] = useState(false)
    const handleupdatepassword = () => {
        setupdatepassmodal(false)
        navigation.goBack()
    }
    return (
        <Wrapper isflex1 isBgWhite>
            <Heading heading={"Change Password"} onPress={() => navigation.goBack()} />
            <ScrollView>
                < Wrapper isAligncenter>
                   <Spacer isregular/>
                        <TextInputs placeholder={'maximum 8 character'} uppertext={'Current Password'} />
                        <TextInputs placeholder={'maximum 8 character'} uppertext={'New Password'} />
                        <TextInputs placeholder={'maximum 8 character'} uppertext={'Confirm Password'} />
                </Wrapper>  
            </ScrollView>
            <Button color={colour.white} bgcolor={'gradient'} name={'Update Password'} onpress={() => setupdatepassmodal(true)} />
              <Spacer issmallplus/>
              <Modal isVisible={updatepassmodal} animationInTiming={800} style={{ margin: 0 }} >
                  <Success name={'Your password has been updated successfully!'} onpress={handleupdatepassword} />
              </Modal>
        </Wrapper>
    )
}
export default ChangePassword;