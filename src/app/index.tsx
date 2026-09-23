import Card from '@/components/Card'
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
const index = () => {
  return (

        <Entypo style={styles.plus} name="plus" size={24} color="black" />
        <Feather style={styles.kamera} name="camera" size={24} color="white" />
        <Entypo style={styles.horizontal} name="dots-three-horizontal" size={24} color="white" />

      </View>
      <View>
      <Text style={styles.chats}>צ'אטים</Text>
   <TextInput
          style={styles.input}
         
          placeholder="חיפוש"
        />      
      
      
    

      </View>
      <Card name={'brothre'} time={'14:26'} msg={"لنا فوتي ببجي "} num={"1"} pic={'https://iheartdogs.com/wp-content/uploads/2023/11/dog-1319010_1280-500x325.jpg'} />
      <Card name='Dad' time={"12:55"} msg={"شو لن وينك"} num={"3"} pic={'data:image/png;base64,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'} />
      <Card name='mom' time={'10:07'} msg={"لنو رتبو الدار حبيبتي "} num={"7"} pic={'data:image/png;base64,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'} />

    </View>




  )
}

export default index

const styles = StyleSheet.create({
hdr:{
  flexDirection:"row"
},
plus:{
  borderWidth:1,
  borderRadius:40,
  backgroundColor:'green',
  left:65

},
 horizontal:{
  borderWidth:1,
  borderRadius:40,
  left:459,
    borderColor:'white'

 },
  
  kamera:{
  borderWidth:1,
  borderRadius:40,
  left:70,
  width:40,
  textAlign:'center',
  borderColor:'white'
  },
box2:{
  backgroundColor:'black',
  flex:1
},

chats:{
  color:"white",
  fontSize:50,
  right:100
}




})

