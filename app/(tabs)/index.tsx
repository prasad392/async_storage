import { useEffect, useState } from "react";
import { Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

type taskItem ={
  name: string;
  age: string;
}

export default function Index() {
  const [task,setTask] = useState<taskItem>({
    name: '',
    age: '',
  })
  const handleSave = async()=>{
    const existing = await AsyncStorage.getItem('mytasks')
    const mytasks = existing ? JSON.parse(existing) : [];
    mytasks.push(task)
    await AsyncStorage.setItem('mytasks',JSON.stringify(mytasks))
    console.log(task)
  }
  
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'}/>
      <View style={styles.addBox}>
        <TextInput
        style={styles.input}
        value={task.name}
        onChangeText={(txt)=>setTask(prev=>({...prev,name: txt}))}
        placeholder="name"
        />
        <TextInput
        style={styles.input}
        value={task.age}
        onChangeText={(txt)=>setTask(prev=>({...prev,age:txt}))}
        placeholder="age"
        />
        <TouchableOpacity style={styles.saveBox} onPress={handleSave}>
          <Text style={{color:'#000',fontSize:22,fontWeight:600}}> save </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  addBox:{
    backgroundColor:'rgba(0,0,0,0.6)',
    width:'90%',
    height:200,
    marginHorizontal:'auto',
    marginVertical:20,
    borderRadius:12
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
  saveBox:{
    backgroundColor:'#ffd60a',
    width:'80%',
    marginHorizontal:'auto',
    borderRadius:8,
    height:40,
    alignItems:'center',
    justifyContent:'center'
  }
})