import { View, Text, StyleSheet, Platform, StatusBar, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { router } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'

type taskItem ={
  name: string;
  age: string;
}

const Darkmode = () => {
  const [users,setUsers] = useState<taskItem[]>([])
  const getUsers =async()=>{
    try{
      const storedUser = await AsyncStorage.getItem('mytasks')
      if(storedUser){
        setUsers(JSON.parse(storedUser))
        console.log(storedUser)
        console.log(JSON.parse(storedUser))
      }
    }
    catch(err){
      console.log(err)
    }
  }

  const handleDelUser=async(item : string)=>{
    const stored = await AsyncStorage.getItem('mytasks');
    if(stored){
      const mytasks :taskItem[] = JSON.parse(stored)
      const updatedtasks = mytasks.filter(t=>t.name !== item)
      await AsyncStorage.setItem('mytasks',JSON.stringify(updatedtasks))
      setUsers(updatedtasks)
    }
  }
  useEffect(()=>{
    getUsers()
  },[])

  return (
    <View style={styles.container}>
        <StatusBar barStyle={'dark-content'}/>
        <Text 
            onPress={()=>router.back()}
            > 
            <Ionicons name='arrow-back-outline' size={32}/> 
        </Text>
        <Text>Darkmode</Text>
        <View>
          <FlatList
          data={users}
          keyExtractor={item=>item.name.toString()}
          renderItem={({item})=>(
            <View>
              <Text> {item.name} </Text>
              <Text style={{fontSize:24}} onPress={()=>handleDelUser(item.name)}> Del</Text>
            </View>
          )}
          />
        </View>
    </View>
  )
}

export default Darkmode

const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0
    }
})