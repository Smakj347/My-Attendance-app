import { StyleSheet, Text, View,StatusBar } from 'react-native'
import React from 'react'
import {Stack} from 'expo-router'

const contact = () => {
  return (
    <View style={styles.bar}>
      <Text>contact</Text>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar  />
    </View>
  )
}

export default contact

const styles = StyleSheet.create({
    bar:{
        backgroundColor:'blue'
    }
})