import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ThemedText  } from '@/components/themed-text';
const mainPage = () => {
    const name = 'Saeed';
  return (
    <View>
        
      <Text style={styles.container}>mainPage</Text>
      
    {/* <Text style={styles.container}>Hi {props.name}</Text> */}

       <ThemedText>Get ready for your tasks, {name }! </ThemedText>
<Pressable
 style={({pressed})=>[styles.link, pressed && styles.pressed]}>
 
  <Text style={{color: '#f2f2f2', justifyContent:'center',flex:1}}> Go to Login page</Text>
</Pressable>
    </View>

    
  )
}

export default mainPage

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
        color:'black'
    },
    pressed: {
        opacity: 0.7
    },
      link: {
        padding:10,
        backgroundColor: 'blue',
        borderRadius: 5,
        marginVertical:10,
        borderBottomWidth: 1,
    }

})