import React, { useEffect, useState } from "react";
import { ImageBackground,  }from "react-native"
import { useNavigation } from "@react-navigation/native"; 
 import { appFonts,boxGradient,images } from "../../../services";
import LinearGradient from "react-native-linear-gradient";
import { Wrapper } from "../../../components";


const Splashscreen=()=>{
const navigation=useNavigation();
 const [screen,setscreen]=useState("logo")

 useEffect(()=>{
    const simple=setTimeout(()=>{
        setscreen("next")
    },2000);


    const home=setTimeout(()=>{
navigation.replace("onboarding")
    },4000);
    return()=>{
      clearTimeout(simple);
      clearTimeout(home);
    }
 },[navigation])


    return(
 <Wrapper isflex1>
  {
    screen==="logo"?( 
<LinearGradient 
colors={boxGradient.colors}
end={boxGradient.end}
start={boxGradient.start}
style={{flex:1}}
>

</LinearGradient>


    ):(<ImageBackground source={images.splash2}  style={{flex:1}}/>)
  }
 </Wrapper>
 
    )
}
export default Splashscreen;