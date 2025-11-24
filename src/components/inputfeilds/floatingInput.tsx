import { View, Text, StyleSheet, Animated, TextInput } from 'react-native'
import React, { useRef } from 'react'

type inputItem={
  label: string;
  value: string;
  onChangeText: (txt: string)=>void;
}

const FloatingInput:React.FC<inputItem> = ({label,value,onChangeText}) => {
    const anim = useRef(new Animated.Value(value ? 1 : 0)).current;
    const handleFocus=()=>{
        Animated.timing(anim,{
            toValue:1,
            useNativeDriver:false,
            duration:200,
        }).start()
    }
    const handleBlur=()=>{
        Animated.timing(anim,{
            toValue:value ? 1 : 0,
            useNativeDriver:false,
            duration:200,
        }).start()
    }
  return (
    <View style={styles.inputBox}>
        <Animated.Text
        style={{
            position:'absolute',
            left:45,
            top: anim.interpolate({inputRange: [0,1],outputRange:[35,8]}),
            color:'#fff',
            backgroundColor:'#3e3e3e',
            zIndex:1000,
            fontSize: anim.interpolate({inputRange: [0,1] , outputRange:[18,16]})
        }}
        >
            {label}
        </Animated.Text>
        <TextInput
        style={styles.input}
        placeholder=''
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChangeText={onChangeText}
        />
    </View>
  )
}

export default FloatingInput

const styles = StyleSheet.create({
    inputBox:{
    backgroundColor:'#3e3e3e',
    height:100,
    width:'90%',
    marginHorizontal:'auto',
    marginVertical:20
  },
  input:{
    borderWidth:1,
    borderColor:'#000',
    width:'80%',
    marginVertical:20,
    marginHorizontal:'auto',
    borderRadius:8,
    color:'#fff',
    fontSize:20,
    height:60
  },
})