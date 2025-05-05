import React, { useState } from "react";
import Subcriptioncontent from "../subscriptioncontent";
import Modal from "react-native-modal"
import { colour, images } from "../../services";
import FreetrailModal from "../freetrailmodal";
import { Spacer, Wrapper, Text, Moreinfo, Button } from "../../components"

const AboutsModal = ({ closemodal }) => {

  const about = [
    {
      id: 1,
      text: "Access 500+ exclusive workouts. New workouts added weekly."
    },
    {
      id: 2,
      text: "Complete challenges tailored to your workout preferences, goals, and fitness level."
    },
    {
      id: 3,
      text: "Build your own workout plan using an easy-to-use calendar."
    },
    {
      id: 4,
      text: "Create your own playlists with favourite workouts."
    },
    {
      id: 5,
      text: "Enter members raffles to win customized workouts made by the viewer."
    },
    {
      id: 6,
      text: "Listen to coffee talks and Active Chats about health and fitness-related topics."
    },
    {
      id: 7,
      text: "Contact me for more recommendations and personalized advice."
    }
  ];

  const plan = [
    { id: 1, name: "500+ Exclusive", name2: "Videos", image: images.video },
    { id: 2, name: "Challenges", image: images.challenge },
    { id: 3, name: "Calenders", image: images.calender },
    { id: 4, name: "Chats &", name2: "More", image: images.chat }];



  const [trailmodal, settrailmodal] = useState(false)

  const handlefreemodal = () => {

    settrailmodal(true)


  }



  return (
    <Wrapper isAboutModalview>
      <Spacer isxxlarge />
      <Wrapper isAligncenter>
        <Text ish6>Join to Access</Text>
        <Spacer issmall/>
        <Text ish7>EXCLUSIVE CONTENT</Text>
        <Spacer isregular/>
        <Subcriptioncontent data={plan} />
        <Wrapper >
          <Moreinfo data={about} />
          <Spacer isxlarge />
          <Button name={"Start free Trial"} bgcolor={"gradient"} color={colour.white} onpress={handlefreemodal} />
          <Spacer isregular />
          <Button name={"Cancel"} bgcolor={"white"} color={colour.blue} border={true} onpress={() => closemodal(false)} />
        </Wrapper>
      </Wrapper>
      <Modal isVisible={trailmodal} animationInTiming={800}  >
        <FreetrailModal close={closemodal} />
      </Modal>
    </Wrapper>
  )
}

export default AboutsModal;