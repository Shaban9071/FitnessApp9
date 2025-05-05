import React from "react";
import{
TouchableOpacity,
 
 
}from "react-native"
import { Text } from "../../components";

 

const Clickable=({name})=>{
    return(
 <TouchableOpacity>
    <Text isRedBoldTiny isBlue >{name}</Text>
    </TouchableOpacity>
    )
}
 
export default Clickable;