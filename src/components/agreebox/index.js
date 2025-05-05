import React, { useState } from "react";
import{
    
TouchableOpacity
}from  "react-native"
 
import Icon from "react-native-vector-icons/MaterialIcons"
 import { appstyle, colour } from "../../services";
import { responsiveFont } from "react-native-responsive-hook";
const Agreebox=()=>{
    const[agree,setagree]=useState(false)
    return(
         <TouchableOpacity onPress={() => setagree(!agree)} style={[appstyle.agreeboxview, { backgroundColor: agree ? colour.blue :'transparent'}]}>
                                    <Icon name={agree? "check" : null} size={responsiveFont(10)} style={{ color: colour.white  }} />
                                </TouchableOpacity>
    )
}
 

export default Agreebox