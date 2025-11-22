
import { View, Text, ImageSourcePropType, StyleSheet, Platform, StatusBar, Image } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { moviesData } from '@/src/data/mockdata';
import { Ionicons } from '@expo/vector-icons';

type mvParams ={
  id: string;
}

export default function ProductDetails() {
  const { id } = useLocalSearchParams<mvParams>();
  const movie = moviesData.find(mv=>mv.id === Number(id))
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'}/>
      <Text 
      onPress={()=>router.back()}
      > 
      <Ionicons name='arrow-back-outline' size={32}/> 
      </Text>
      <View style={styles.moovieBox}>
        <View style={styles.imgBox}>
          <Image
          source={movie?.thumbnail}
          style={styles.image}
          />
        </View>
        <Text style={styles.label}> {movie?.title} </Text>
        <View style={styles.movieInfo}>
          <Text style={{fontSize:20}}>Released Year : <Text style={{fontWeight:600}}>{movie?.year}</Text> </Text>
          <Text style={{fontSize:20,marginVertical:20}}>Genre : 
            <Text style={{fontWeight:600}}>
              {
                movie?.genre.map((gen,index)=>(
                  <Text key={index}> {gen}, </Text>
                ))
              }
            </Text>
          </Text>
          <Text style={{fontSize:20}}>Cast : 
            <Text style={{fontWeight:600}}>
              {
                movie?.cast.map((gen,index)=>(
                  <Text key={index}> {gen}, </Text>
                ))
              }
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex:1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0
  },
  moovieBox:{
    width:'90%',
    marginHorizontal:'auto',
    marginVertical:20,
    height:'auto',
  },
  imgBox:{
    alignItems:'center',
    justifyContent:'center',
    marginVertical:20
  },
  image:{
    width:200,
    height:300
  },
  label:{
    textAlign:'center',
    fontSize:24,
    fontWeight:600
  },
  movieInfo:{
    width:'85%',
    marginHorizontal:'auto',
    marginVertical:20,
    height:'auto',
  }
})