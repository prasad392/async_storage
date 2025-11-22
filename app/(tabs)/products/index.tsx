
import Moviecard from '@/src/components/customcards/moviecard';
import { moviesData } from '@/src/data/mockdata';
import { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, Platform, StatusBar, ImageSourcePropType, ScrollView, TextInput } from 'react-native';

type mvData ={
    id: number;
    title: string;
    year: number;
    cast : string[];
    genre: string[];
    thumbnail: ImageSourcePropType;
}

export default function Products() {
  const [data,setData] = useState<mvData[]>([])
  const [searchText,setSearchText] = useState('')
  const filterData = moviesData.filter(movie=>movie.title.toLowerCase().includes(searchText.toLowerCase()))
  
  useEffect(()=>{
    setData(moviesData)
  },[])
  
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'}/>
      <Text style={{color:'#000', fontSize:22,textAlign:'center'}}> Movie cards </Text>
      <TextInput
      style={styles.input}
      placeholder='Enter movie name'
      placeholderTextColor={"#3e3e3e"}
      value={searchText}
      onChangeText={(txt)=>{
        setSearchText(txt)
      }}
      />
      
        <ScrollView>
          {searchText.length > 0 ? (
            filterData.length > 0 ? (
              <Moviecard data={filterData} />
            ) : (
              <Text style={{ textAlign: 'center', fontSize: 18, marginTop: 20 }}>
                No Data
              </Text>
            )
          ) : (
            <Moviecard data={data} />
          )}
        </ScrollView>

    </View>
  );
}
const styles = StyleSheet.create({
  container:{
    flex:1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0
  },
  input:{
    borderWidth:2,
    borderColor:'#000',
    width:'90%',
    marginHorizontal:'auto',
    marginVertical:20,
    borderRadius:12,
    color:'#000',
    fontSize:20
  }
})