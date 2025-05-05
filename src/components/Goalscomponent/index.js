import React from 'react';
import { TouchableOpacity } from 'react-native';
import { appstyle, colour } from '../../services'; 
import { Text, Image, Wrapper, Spacer } from '../../components';

const GoalsComponent = ({ data, handlePress, selected }) => {


  const Conatiner = ({ item, index }) => {

    return (
      <Wrapper isAligncenter>
        <Spacer issmallplus />
        <TouchableOpacity
          onPress={() => handlePress(index)}
          style={[
            appstyle.optionsview,
            {
              borderColor: selected[index] ? colour.blue : colour.bordersilver,
              borderWidth: selected[index] ? 2 : 1,
            },
          ]}
        >
          <Wrapper isRowdirection isAligncenter>
            <Image source={item.image} isGoalImage />
            <Spacer horizantal isregular />
            <Text isPopinMedReg isDarkBlue>{item.name}</Text>
          </Wrapper>
        </TouchableOpacity>
      </Wrapper>
    );
  };

  return (
    <Wrapper>
      <Spacer isregular />
      {
        data.map((item, index) => <Conatiner key={item.id} item={item} index={index} />)
      }
    </Wrapper>
  );
};



export default GoalsComponent;
