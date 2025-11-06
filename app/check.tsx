import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {  Stack } from "expo-router";

export default function check() {
  return (
    <View style={{flex:1}}>
        <Stack/>
      <Text>Footer</Text>
    </View>
  )
}

const styles = StyleSheet.create({})