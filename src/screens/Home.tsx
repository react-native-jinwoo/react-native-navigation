import React from "react";
import { Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styled from "styled-components/native";

const Container = styled(SafeAreaView)`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #ffffff;
`;
const StyledText = styled.Text`
  font-size: 30px;
  margin-bottom: 10px;
`;

export default function Home({ navigation }: any) {
  return (
    <Container>
      <StyledText>Home</StyledText>
      <Button
        title="go to the list screen"
        onPress={() => navigation.navigate("List")}
      />
    </Container>
  );
}
