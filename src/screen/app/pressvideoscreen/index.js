import { useNavigation, useRoute } from "@react-navigation/native";
import React, {  useState } from "react";
import {  ImageBackground, TouchableOpacity  } from "react-native"
import {
    heightPercentageToDP as responsiveheight, responsiveFont,
    widthPercentageToDP as responsivewidth
} from "react-native-responsive-hook";
import { Icon } from "@rneui/base";
import LinearGradient from "react-native-linear-gradient";
import { appFonts, appstyle, boxGradient, colour,  } from "../../../services";
import Modal from "react-native-modal"
import { Playlist, Download, BuyModal, Comments, Button, Heading, Text, Wrapper, Spacer, TextInputs } from "../../../components";

const Pressvideo = () => {
    const navigation = useNavigation()
    const route = useRoute();
    const { item, index } = route.params

    const playview = [{ name: "Description", id: 1 }, { name: "Comments", id: 2 }, { name: "Buy", id: 3 }]

    const [click, setclick] = useState(0)

    const handlePress = (index) => {
        setclick(index)
    }

    const resetClick = () => {
        setclick(0);
    };


    const [downloadmodal, setdownloadmodal] = useState(false)
    const [playlistmodal, setplaylistmodal] = useState(false)


    const [upgrade, setupgrade] = useState(false)
    const [upgrademodal, setupgrademodal] = useState(false)
    const [buymodal, setbuymodal] = useState(false)

    const [star, setstar] = useState(false)

    const Play = ({ item, index }) => {
        return (

            <Wrapper isMarginHorizantalSmall>
                <TouchableOpacity onPress={() => handlePress(index)} style={[appstyle.Presstouchablecontainer, { backgroundColor: click === index ? colour.darkpink : 'transparent', borderColor: click === index ? colour.darkpink : colour.bordersilver }]}>
                    <Text isPressOptionText iswhite={click === index} isBlack={click !== index}>{item.name}</Text>
                </TouchableOpacity>
            </Wrapper>
        )
    }




    return (


        <Wrapper isflex1 isBgWhite >
            <Heading heading={index === 0 || index === 3 || index === 5 ? "Split Strenght Training" : "Challenge"} onPress={() => navigation.goBack()} />

            {
                index === 1 ? <Wrapper isIndex1view /> : null
            }
            {(index === 2 || index === 4) && (
                <Wrapper isIndex2view />
            )}


            <LinearGradient
                colors={boxGradient.colors}
                end={boxGradient.end}
                start={boxGradient.start}
                style={appstyle.PressgradientmainView}
            >
                <ImageBackground source={item.workout}
                    style={appstyle.mainimage}
                    imageStyle={{ borderRadius: responsivewidth(6) }}>

                    <Wrapper isPressIconView>
                        <TouchableOpacity style={appstyle.PressUppericon} onPress={() => setdownloadmodal(true)} >
                            <Icon name='arrow-collapse-down' type="material-community" size={22} color={colour.white} />
                            <Modal isVisible={downloadmodal} style={{ margin: 0 }} animationInTiming={800}  >
                                <Download setdownload={setdownloadmodal} item={item} />
                            </Modal>



                        </TouchableOpacity>
                        <>
                            <TouchableOpacity style={appstyle.PressUppericon} onPress={() => setplaylistmodal(true)} >
                                <Icon name='play' type="material-community" size={22} color={colour.white} />

                                <Wrapper isPlusIconView>
                                    <Icon name='plus' size={10} color={colour.white} type="material-community" />
                                </Wrapper>

                                <Modal isVisible={playlistmodal} animationInTiming={800} style={{ margin: 0 }}>
                                    <Playlist setaddplaylist={setplaylistmodal} />
                                </Modal>
                            </TouchableOpacity>


                        </>

                    </Wrapper>

                    <Wrapper isAligncenter  >

                        <Spacer isxxlarge />
                        <Spacer isregular />
                        <Wrapper isPressIconView isBgWhite>
                            <Icon name="play" size={45} color={colour.darkpink} type="material-community" />
                            {
                                index === 1 && (
                                    < Wrapper isLockiconview>
                                        <Icon name="lock" size={90} color={colour.black} type="material-community" />
                                    </Wrapper>
                                )
                            }
                        </Wrapper>

                    </Wrapper>

                    <Wrapper isImageBottomView>
                        <Wrapper isAligncenter isJustifycenter isRowdirection isMarginLeftSmall ma>
                            <Icon name="clock-outline" type="material-community" size={12} color={colour.white} />
                            <Spacer horizantal istiny />
                            <Text isPopinLightTiny iswhite style={{ top: 1 }}>45 Minutes</Text>
                            <Spacer horizantal isregular />
                            <Icon name="run-fast" type="material-community" size={12} color={colour.white} />
                            <Spacer horizantal istiny />
                            <Text isPopinLightTiny iswhite>Intermidiate</Text>
                        </Wrapper>
                        <TouchableOpacity style={{ marginRight: responsivewidth(2) }} onPress={() => setstar(!star)}>
                            <Icon name="star" size={18} type="material-community" color={star ? colour.redstar : colour.white} />
                        </TouchableOpacity>



                    </Wrapper>

                </ImageBackground>




            </LinearGradient>
            <Spacer isregular />

            {
                (index === 0 || index === 3 || index === 5) && (

                    <Wrapper isRowdirection isJustifycenter  >
                        {
                            playview.map((item, index) => <Play key={item.id} item={item} index={index} />)
                        }

                    </Wrapper>
                )
            }

            {
                click === 0 && (

                    < Wrapper isMarginLeftMedium>
                        <Spacer issmallplus />
                        <Text isLatoBoldReg isBlue>Split Strenght Training</Text>
                        <Wrapper  >
                            <Spacer issmall />
                            <Text isPopinRegTiny isDarkSilver>The lower abdomen and hips are the most difficult areas of the body to reduce when we are on a diet.Even so,in this area , especially the legs as a whole,you can reduce weight even if use don't use tools</Text>
                        </Wrapper>
                        {
                            index === 1 && (
                                <Wrapper isMarginRightMedium>
                                    <Spacer ismedium />
                                    <Button name={"Upgrade to view"} color={colour.white} bgcolor={"gradient"} onpress={() => navigation.navigate("Subscription")} />
                                </Wrapper>
                            )
                        }
                        {
                            (index === 2 || index === 4) && (
                                <Wrapper isMarginRightMedium>
                                    <Spacer ismedium />
                                    <Button name={"Upgrade to view or Buy"} color={colour.white} bgcolor={"gradient"} onpress={() => setbuymodal(true)} />
                                    <Modal isVisible={buymodal} style={{ flex: 1, top: responsiveheight(46) }}>
                                        <BuyModal resetclick={resetClick} setupgrade={setbuymodal} />
                                    </Modal>


                                    <Wrapper isLowerLockicon>
                                        <Icon name="lock" size={80} color={"black"} />
                                    </Wrapper>



                                </Wrapper>
                            )
                        }


                    </Wrapper>

                )
            }
            {
                click === 1 && (


                    <Wrapper isAligncenter>
                        <Wrapper isPressCommentsModal>
                            <Wrapper isMarginVerSmall isMarginLeftSmallplus>
                                <Text isPopinSBSmallp isBlack>24 COMMENTS</Text>
                            </Wrapper>

                            <Wrapper isBoarderLine />


                            <Comments />



                            <Wrapper isBgWhite isAligncenter height={responsiveheight(15)}>

                                <Wrapper style={{ bottom: responsiveheight(3) }}>
                                    <TextInputs
                                        placeholder={"Messages"}
                                        commentsicon={true}
                                    />
                                </Wrapper>

                            </Wrapper>
                        </Wrapper>
                    </Wrapper>

                )
            }

            {
                click === 2 && (
                    <Wrapper isBuyModalView>

                        <BuyModal resetclick={resetClick} setupgrade={setupgrade} />
                    </Wrapper>

                )
            }







        </Wrapper>


    )
}
 

export default Pressvideo;