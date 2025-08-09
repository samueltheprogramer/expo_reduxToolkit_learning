import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, decrementByAmmount, incrementByAmmount, incremnet, reset } from '../../redux/counter/counterSlice'

const CounterScreen = () => {
    const value = useSelector((state) => state.counter.value)
    const dispatch=useDispatch()
  return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
          <Text style={{ fontSize: 24 }}>Count: {value} </Text>
          <Button title='Increment' onPress={() => dispatch(incremnet())} />
          <Button title="Decrement" onPress={() => dispatch(decrement())} />
          <Button title="IncrementBy" onPress={() => dispatch(incrementByAmmount(5))} />
          <Button title="DecrementBy" onPress={() => dispatch(decrementByAmmount(5))} />
          <Button title='Reset' onPress={()=>dispatch(reset())}/>
    </View>
  )
}

export default CounterScreen

const styles = StyleSheet.create({})