import React, { useState } from "react";

import { useNavigation } from "@react-navigation/native";
import { colour } from "../../../services";
import Modal from "react-native-modal"
import { Success, Button, ScrollView, CustomCalendar, Heading, Wrapper, Spacer, TextInputs } from "../../../components";
import { useRef } from 'react';

import moment from 'moment';

const Workschedule = () => {
  const navigation = useNavigation();
  const [createdModal, setCreatedModal] = useState(false);

  const handleCloseCreatedModal = () => {
    setCreatedModal(false);
    navigation.pop(2);
  };


  const calendarRef = useRef(null);
  const [currentDate, setCurrentDate] = useState(moment().format("YYYY-MM-DD"));
  const handlePrevMonth = () => {
    const newDate = moment(currentDate).subtract(1, 'month').format("YYYY-MM-DD");
    setCurrentDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = moment(currentDate).add(1, 'month').format("YYYY-MM-DD");
    setCurrentDate(newDate);
  };

  const handleIncreaseYear = () => {
    const newDate = moment(currentDate).add(1, 'year').format("YYYY-MM-DD");
    setCurrentDate(newDate);
  };

  const handleDecreaseYear = () => {
    const newDate = moment(currentDate).subtract(1, 'year').format("YYYY-MM-DD");
    setCurrentDate(newDate);
  };






  return (
    <Wrapper isflex1 isBgWhite>
      <Heading heading="Workout Schedule" onPress={() => navigation.goBack()} />

      <Wrapper isflex1 isJustifySpaceBetween>
      <ScrollView  >
        <Spacer ismedium />

        <Wrapper isAligncenter>
          <CustomCalendar
            currentDate={currentDate}
            onDateChange={setCurrentDate}
            onNextMonth={handleNextMonth}
            onPrevMonth={handlePrevMonth}
            onIncreaseYear={handleIncreaseYear}
            onDecreaseYear={handleDecreaseYear}
            isMonthly={false}
            oneday={true}
          />
        </Wrapper>
        <Spacer issmall />
       <Wrapper isAligncenter>
       <TextInputs
          placeholder={"Type here..."}
          uppertext={"Name"}
        />
       </Wrapper>
      

        <Modal
          isVisible={createdModal}
          style={{ margin: 0 }}
        >
          <Success
            name="Your workout schedule has been created successfully!"
            onpress={handleCloseCreatedModal}
          />
        </Modal>
      </ScrollView>
      <Spacer isregular/>

      </Wrapper>
      <Button
          name="Create Schedule"
          color={colour.white}
          bgcolor="gradient"
          onpress={() => setCreatedModal(true)}
        />
        <Spacer isregular/>
    </Wrapper>
  );
};

export default Workschedule;
