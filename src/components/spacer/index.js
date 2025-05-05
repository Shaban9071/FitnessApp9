import React from "react";
import { View } from "react-native";
import { sizes } from "../../services";


const Tempspacer=({height,width})=>{
    return(
        <View style={{height,width}}/>
    )
}



export default function Spacer({ issmallplus,isxtiny,height,width,horizantal,issmall,isregular,ismedium,islarge,istiny,ismarginbottom,isxlarge,isxxlarge ,isXxxlarge    }){

const tempsizes=
istiny?sizes.TinyMargin :isxtiny?sizes.xTinyMargin:
issmall?sizes.SmallMargin:issmallplus?sizes.SmallMarginPlus:
isregular?sizes.RegularMargin:
ismedium?sizes.MediumMargin:
islarge?sizes.LargeMargin:ismarginbottom?sizes.marginBottom:isxlarge?sizes.xlMargin:isxxlarge?sizes.xxlMargin:isXxxlarge?sizes.XxxlMargin:sizes.RegularMargin




const defaultheight= !horizantal?height||tempsizes:0;
const defaultwidth=horizantal?tempsizes:width||0


return(

 <Tempspacer height={defaultheight}   width={defaultwidth}/>

)


}