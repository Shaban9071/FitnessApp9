import React, { useState } from "react"; 
import { useResponsive, heightPercentageToDP as responsiveheight, widthPercentageToDP as responsivewidth, heightPercentageToDP, widthPercentageToDP, responsiveFont } from "react-native-responsive-hook";
import { colour, images } from "../../../services";
import Modal from "react-native-modal"
import { Success, Button,   Heading, TextInputs, Spacer,ScrollView } from "../../../components";
import { useNavigation } from "@react-navigation/native";
import {Wrapper,Image} from "../../../components";
import { Icon } from "@rneui/base";
const Profile = () => {
    
    const navigation = useNavigation();
    const [editmodal, seteditmodal] = useState(false)
    const handleedit = () => {
        seteditmodal(false)
        navigation.goBack()

    }
    return (
        <Wrapper isflex1 isBgWhite>
  <Heading heading={"Edit Profile"} onPress={() => navigation.goBack()} />
  <Wrapper style={{ flex: 1, justifyContent: "space-between" }}>
    <ScrollView contentContainerStyle={{ paddingBottom: responsiveheight(5) }}>
      <Spacer ismedium />
      <Wrapper isAligncenter>
        <Image source={images.profilepic} isProfileImage />
        <Wrapper isProfileEditIcon>
          <Icon
            type="material-community"
            name="pencil"
            size={responsiveFont(16)}
            style={{
              padding: responsivewidth(1),
              transform: [{ rotate: "270deg" }],
            }}
            color={colour.white}
          />
        </Wrapper>

        <TextInputs placeholder={"Type here..."} uppertext={"Full name"} />
        <TextInputs
          placeholder={"example@email.com"}
          uppertext={"Email Address"}
        />
      </Wrapper>
    </ScrollView>

   
    <Wrapper isPaddingVerticalSmall>
      <Button
        name={"Update Profile"}
        bgcolor={"gradient"}
        color={colour.white}
        onpress={() => seteditmodal(true)}
      />
    </Wrapper>
   
  </Wrapper>
 

  <Modal isVisible={editmodal} style={{ margin: 0 }} animationInTiming={800}>
    <Success
      name={"Your profile has been edit successfully!"}
      onpress={handleedit}
    />
  </Modal>
 
</Wrapper>

    )
}
 


export default Profile;