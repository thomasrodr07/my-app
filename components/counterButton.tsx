import { Text, Button, View } from 'react-native'
import { useState, useRef } from 'react';

export function CounterButton(){
  const [count, setCount] = useState(0)
  const countRef = useRef(0)

  return(
    <View
    >
     <Text> Count: {count} </Text>
      <Text> CountRef: {countRef.current} </Text>
      <Button
        onPress={() => {
          setCount(count +1)
          countRef.current = countRef.current + 1

        }}
        title= "Increment"
        color="#841584"
        accessibilityLabel="Learn more about this purple button"
      />
    </View>
    );
}

export function HelloWorld(){
    return(
    <View
     
    >
      <Text>Hello World!</Text>
    </View>
    );
}