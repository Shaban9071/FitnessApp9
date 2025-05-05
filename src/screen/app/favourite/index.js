import React, { useState } from "react";
import { TouchableOpacity, } from "react-native"
import { colour, images } from "../../../services";
import Modal from "react-native-modal"
import { Button, Playlist, Videos, Homeheading, Wrapper, Spacer, Text, ScrollView } from "../../../components";
import { useNavigation } from "@react-navigation/native";



const Favourite = () => {
    const navigation = useNavigation();
    const option = [{ name: "Favourites", id: 1 }, { name: "Playlist", id: 2 }, { name: "Purchased", id: 3 }]

    const favouritepurchase =
        [{ headingone: "Play-list 1", workout: images.platlistimg1, id: 1, play: true },
        { headingone: "Play-list 2", workout: images.playlistimg2, id: 3, play: true },
        { headingone: "Play-list 3", workout: images.playlistimg3, id: 4, play: true }]

    const workouts = [
        { id: 1, workout: images.squat1, play: true, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 2, workout: images.jumpingjack2, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 3, workout: images.backwardlunge3, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 4, workout: images.squat4, play: true, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 5, workout: images.jumpingjack5, play: false, headingone: "Split Strenght", headingtwo: "Training" },
        { id: 6, workout: images.squat6, play: true, headingone: "Split Strenght", headingtwo: "Training" },
    ];








    const favouriteplaylist = [
        { headingone: "Play-list 1", workout: images.platlistimg1, id: 1, play: true },
        { headingone: "Play-list 2", workout: images.playlistimg2, id: 2, play: true }
    ]

    const [selected, setselected] = useState(0)
    const [Createplaylist, setCreateplaylist] = useState(false)

    const handlepress = (index) => {
        setselected(index)
    }



    const Options = ({ item, index }) => {
        return (

            <Wrapper isMarginHorizantalSmall>
                <TouchableOpacity onPress={() => handlepress(index)}  >
                    <Wrapper isPaddingHorizf2 isPaddingVerTiny isBgWhite={selected !== index} isBgDarkPink={selected === index} isBorderRadiusf20 isBoaderWxxTiny isBorderdarkpink={selected === index} isBoadersilver={selected !== index} >
                        <Text isPopinRegMed iswhite={selected === index} isBlack={selected !== index}>
                            {item.name}
                        </Text>
                    </Wrapper>
                </TouchableOpacity>

            </Wrapper>


        )
    }

    return (

        <Wrapper isflex1 isBgWhite  >
            <Homeheading />
            <Spacer issmall />
            <Wrapper isRowdirection isMarginLeftSmallplus>
                {option.map((item, index) => (
                    <Options key={item.id} item={item} index={index} />
                ))}
            </Wrapper>

            <Wrapper isflex1>
                <Spacer issmall />
                {
                    selected === 0 && (
                        <ScrollView >
                               <Spacer issmallplus/>
                            <Videos data={workouts} staricon={true} />
                            <Spacer isxxlarge />
                        </ScrollView>



                    )
                }
                {
                    selected === 1 && (
                        <Wrapper isflex1 >
   <Spacer issmallplus/>
                            <Videos data={favouriteplaylist} showtenvideo={true} OnVideoPress={(item, index) => navigation.navigate("playlistscreen", { item, index })
                            } />
                            <Button name={"Create Playlist"} color={colour.white} bgcolor={"gradient"} onpress={() => setCreateplaylist(true)} />
                            <Modal isVisible={Createplaylist} animationInTiming={700} style={{ margin: 0 }} >
                                <Playlist Cancle={() => setCreateplaylist(false)} />
                            </Modal>
                        </Wrapper>
                    )
                }
                {
                    selected === 2 && (
                        <Wrapper isflex1  >
                            <Spacer issmallplus/>
                            <Videos data={favouritepurchase} showtenvideo={true} OnVideoPress={() => { }} />
                        </Wrapper>
                    )
                }
            </Wrapper>


        </Wrapper>


    )
}

export default Favourite;