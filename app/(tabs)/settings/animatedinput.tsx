import { View, Text, StyleSheet, Platform, StatusBar, TextInput, Animated, KeyboardAvoidingView, ScrollView } from 'react-native'
import React, { useRef, useState } from 'react'
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import FloatingInput from '@/src/components/inputfeilds/floatingInput';

const Animatedinput = () => {
  const [task,setTask] = useState({ name: '', age: '', email: '', address: '' });

  return (
    <View style={styles.container}>
      <Text 
            onPress={()=>router.back()}
            > 
            <Ionicons name='arrow-back-outline' size={32}/> 
        </Text>
      <Text>Animatedinput</Text>
        <KeyboardAvoidingView>
          <ScrollView>
            <FloatingInput
            label='Name'
            value={task.name}
            onChangeText={(txt)=>setTask(prev=>({...prev,name:txt}))}
            />
            <FloatingInput
            label='Age'
            value={task.age}
            onChangeText={(txt)=>setTask(prev=>({...prev,age:txt}))}
            />
            <FloatingInput
            label='email'
            value={task.email}
            onChangeText={(txt)=>setTask(prev=>({...prev,email:txt}))}
            />
            <FloatingInput
            label='Address'
            value={task.address}
            onChangeText={(txt)=>setTask(prev=>({...prev,address:txt}))}
            />
          </ScrollView>
        </KeyboardAvoidingView>
    </View>
  )
}

export default Animatedinput;

const styles = StyleSheet.create({
  container:{
    flex:1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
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