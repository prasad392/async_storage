import { View, Text, Button, StyleSheet, Platform, StatusBar, ImageSourcePropType, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import React from 'react'
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const Settings = () => {
  return (
    <View style={styles.container}>
        <StatusBar barStyle={'dark-content'}/>
        <View style={styles.darkBox}>
            <Text style={{fontSize:22}}> Dark mode </Text>
            <TouchableOpacity
            onPress={()=>{
                router.push({
                    pathname: '/(tabs)/settings/darkmode',
                })
            }}
            >
                <Ionicons name='arrow-forward' size={32}/>
            </TouchableOpacity>
        </View>
        <View style={styles.darkBox}>
            <Text style={{fontSize:22}}> Inputs </Text>
            <TouchableOpacity
            onPress={()=>{
                router.push({
                    pathname: '/(tabs)/settings/animatedinput',
                })
            }}
            >
                <Ionicons name='arrow-forward' size={32}/>
            </TouchableOpacity>
        </View>
    </View>
  )
}

export default Settings
const styles = StyleSheet.create({
  container:{
    flex:1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0
  },
  darkBox:{
    flexDirection:'row',
    alignItems:'center',
    marginVertical:20,
    width:'90%',
    marginHorizontal:'auto',
    gap:30
  }
})