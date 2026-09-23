import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { green } from 'react-native-reanimated/lib/typescript/Colors'

const Card = (props: any) => {
    return (
        <TouchableOpacity onPress={()=> {alert("hi")}}>
        
        
        <View style={styles.atar}> 
    
            <View style={styles.box}>
                <Text style={styles.name}>{props.name}</Text>
                <Text style={styles.time}>{props.time}</Text>
                <Text style={styles.msg}>{props.msg}</Text>
                <Text style={styles.num}>{props.num}</Text>
            
            </View>

            <Image style={styles.sora} source={{ uri: props.pic }} />

        </View>
       </TouchableOpacity>
    )
}

export default Card

const styles = StyleSheet.create({

    atar: {

        width: "80%",
        height: 100,
        borderWidth: 1,
        alignSelf: "center",
        flexDirection:"row",
alignItems:"center",
justifyContent:"space-between",
borderColor:'white'
    },
      num:{
       width:20,
       height:20,
       borderWidth:1,
       borderRadius:20,
       left:15,
       textAlign:'center' ,                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
       backgroundColor:"green"
    },
    sora: {
        width: 50,
        height: 50,
    },
    name:{
      left:290,
        color:'white'
    },

    msg:{
        left:222,
        color:'white'

    },
    time:{
        color:'white'
    }
})