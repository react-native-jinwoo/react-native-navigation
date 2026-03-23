import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useLayoutEffect } from "react";
import styled from "styled-components/native";

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;
const StyledText = styled.Text`
  font-size: 30px;
  margin-bottom: 10px;
`;

export default function Item({ route, navigation }: any) {
  useLayoutEffect(() => {
    navigation.setOptions({
      headerBackButtonDisplayMode: "default",
      headerTintColor: "#ffffff",
      headerLeft: ({
        onPress,
        tintColor,
      }: {
        onPress?: () => void;
        tintColor?: string;
      }) => {
        return (
          <MaterialCommunityIcons
            name="keyboard-backspace"
            size={30}
            style={{ marginLeft: 11 }}
            color={tintColor}
            onPress={onPress}
          />
        );
      },
      headerRight: ({ tintColor }: { tintColor?: string }) => {
        return (
          <MaterialCommunityIcons
            name="home-variant"
            size={30}
            style={{ marginRight: 11 }}
            color={tintColor}
            onPress={() => navigation.popToTop()}
          />
        );
      },
    });
  }, [navigation, route]);

  return (
    <Container>
      <StyledText>Item</StyledText>
      <StyledText>id: {route.params.id}</StyledText>
      <StyledText>name: {route.params.name}</StyledText>
    </Container>
  );
}
