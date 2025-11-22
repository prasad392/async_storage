import { View, Text, StyleSheet, Image, TouchableOpacity, ImageSourcePropType } from 'react-native'
import React from 'react'
import { router } from 'expo-router';

type mvData ={
    id: number;
    title: string;
    year: number;
    cast : string[];
    genre: string[];
    thumbnail: ImageSourcePropType;
}
type props ={
    data: mvData[]
}
const Moviecard:React.FC<props> = ({data}) => {
  return (
    <>
        {
            data.map((item)=>(
                <View style={styles.mycard} key={item.id}>
                    <View style={styles.cardImg}>
                        <Image
                        source={item.thumbnail}
                        style={styles.image}
                        />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.label}> {item.title} </Text>
                        <Text style={styles.label}> {item.year} </Text>
                        <View style={styles.viewBox}>
                            <TouchableOpacity style={styles.viewBtn} onPress={()=>{
                                router.push({
                                    pathname:'/(tabs)/products/[id]',
                                    params:{id : String(item.id)}
                                })
                            }}>
                                <Text style={{fontSize:18,fontWeight:600}}>view</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            ))
        }
    </>
  )
}

export default Moviecard

const styles = StyleSheet.create({
    mycard:{
        width:'90%',
        marginVertical:20,
        marginHorizontal:'auto',
        height:'auto',
        borderRadius:12,
        flexDirection:'row',
        backgroundColor:'#caf0f8'
    },
    cardImg:{
        flex:1,
        alignItems:'center',
        justifyContent:'center'
    },
    cardInfo:{
        flex:3,
        borderLeftWidth:2,
        borderColor:'#000'
    },
    image:{
        width:70,
        height:90,
        borderRadius:12
    },
    label:{
        fontSize:20,
        fontWeight:600,
        marginTop:10
    },
    viewBox:{
        marginVertical:10,
        width:'85%',
        alignItems:'flex-end'
    },
    viewBtn:{
        alignItems:'center',
        justifyContent:'center',
        width:60,
        height:40,
        backgroundColor:'#0077b6',
        borderRadius:12
    }
})