import { Text, View, Button } from "react-native";
import Animated from 'react-native-reanimated';
import { CounterButton, HelloWorld } from "@/components/counterButton";

export default function Index() {
 
  return (

    <View>
      <HelloWorld />
      <CounterButton />
    </View>


  );
}


