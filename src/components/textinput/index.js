import React, { useState } from "react";
import { TextInput } from "react-native";
import { Icon } from '@rneui/base';
import { appstyle, colour, sizes } from "../../services";
import { Spacer, Text, Wrapper } from "../../components";
import { responsiveFont } from "react-native-responsive-hook";


const TextInputs = ({ uppertext, placeholder, icon, firsticon, secondicon, type, noTouchable, searchbar, commentsicon }) => {
  const [hide, setHide] = useState(false);
  const [value, setValue] = useState('');

  return (
    <Wrapper >
      <Spacer issmallplus />

      {searchbar ? null : <Wrapper isuppertextview  ><Text textcolor isRedRegSmall>{uppertext}</Text></Wrapper>}
      <Wrapper isTextinputview isbgsilver={commentsicon}>
        
        {searchbar && <><Icon type="feather"
          name="search"
          size={responsiveFont(20)} />
          <Spacer horizantal istiny /></>

        }
        {value === '' && (

          <Wrapper style={{ right: 9 }}>
            <Text isPlaceholderdefaulttext isDarkSilver={commentsicon} isgrey={!commentsicon} pointerEvents="none" >
              {placeholder}
            </Text>
            <Spacer isxlarge />
            <Spacer istiny />

          </Wrapper>

        )}


        <TextInput
          value={value}
          onChangeText={setValue}
          editable={noTouchable ? false : true}
          style={appstyle.textinput}
          secureTextEntry={hide}
        />

        {
          icon &&
          (<Icon
            name={hide ? firsticon : secondicon}
            type={type}
            size={responsiveFont(20)}
            color={colour.textcolour}

            onPress={() => setHide(!hide)}
          />)
        }
        {
          commentsicon &&
          (
            <Wrapper isJustifycenter isAligncenter isRowdirection>

              <Icon name="emoticon-happy" type={"material-community"} size={25} color={colour.darksilver} />
              <Spacer horizantal issmallplus />
              <Icon name="send" size={25} type={"material-community"} color={colour.darksilver} style={{ bottom: 2, transform: [{ rotate: '-45deg' }] }} />
            </Wrapper>)
        }
      </Wrapper>

    </Wrapper>
  );
};


export default TextInputs;
