import React from 'react';
import { Text, Button, Spacer, MonthModal } from '../../components';
import { colour } from '../../services';
import Wrapper from '../wrapper';

const DayModal = ({ isVisible, onClose, onContinue, daysData, selection, setSelection }) => {
    return (
        <Wrapper isDayModalContent>
            <Spacer isregular />
            <Text isRedBoldLarge isBlack>Days</Text>
            <Spacer isregular />
            <MonthModal
              data={daysData}
              background={colour.calenderbg}
              selection={selection}         
              setSelection={setSelection}  
            />
            <Spacer issmallplus />
            <Button name={"Continue"} bgcolor={"gradient"} color={colour.white} onpress={onContinue} />
            <Spacer issmall />
            <Button name={"Cancel"} color={colour.blue} bgcolor={"white"} border={true} onpress={onClose} />
        </Wrapper>
    );
};


export default DayModal;
