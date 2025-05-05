import React, { useState } from "react";
import {   colour, images } from "../../services";
import Modal from "react-native-modal"
import { Text, ScrollView, TextInputs,Spacer,Wrapper,Videos,Success,Button } from "../../components";
const Playlist = ({ setaddplaylist }) => {

    const [added, setadded] = useState(false)
    const [Createlist, setCreatelist] = useState(false)
    const [playlistmodal, setplaylistmodal] = useState(false)


    const favouriteplaylist = [
        { headingone: "Play-list 1", workout: images.platlistimg1, id: 1, play: true },
        { headingone: "Play-list 2", workout: images.playlistimg2, id: 2, play: true }
    ]


    const handleclose = () => {
        setadded(false)
        setCreatelist(false)
        setaddplaylist()

    }

    return (
        <Wrapper isflex1>

            <Wrapper isPlayListModal>
                <Spacer isxlarge />
                <Text isRedBoldLarge isBlack>Add to Playlist</Text>
                <Spacer isregular />
               

                    <Wrapper isMarginRightMedium>

                        <Videos data={favouriteplaylist} showtenvideo={true} />
                    </Wrapper>
                    <Spacer isregular />
                    <Button name={"Create New Playlist"} color={colour.white} bgcolor={"gradient"} onpress={() => setCreatelist(true)} />
                    <Spacer issmallplus />
                    <Button bgcolor={colour.white} border={"silver"} name={"Cancle"} color={colour.blue} onpress={handleclose} />

            </Wrapper>

            <Modal isVisible={added} style={{ margin: 0 }} animationInTiming={700} >
                <Success name={"playlist created successfully !"} onpress={handleclose} />


            </Modal>
            <Modal isVisible={Createlist} animationInTiming={700} style={{ margin: 0 }} >

                <ScrollView  >
                    <Wrapper isCreatePlayListModal>
                        <Spacer islarge />
                        <Text isRedBoldLarge isBlack>Create New Playlist</Text>
                        <Spacer isregular />
                        <TextInputs
                            placeholder={"Type here..."}

                        />
                        <Spacer islarge />
                        <Button name={"Create"} color={colour.white} bgcolor={"gradient"} onpress={() => setadded(true)} />

                        <Spacer issmallplus />
                        <Button bgcolor={colour.white} border={"silver"} name={"Cancle"} color={colour.blue} onpress={() => setCreatelist(false)} />
                    </Wrapper>
                </ScrollView>

            </Modal>





        </Wrapper>
    )
}
 
export default Playlist;