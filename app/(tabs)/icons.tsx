  

  import React from 'react'
  import { StyleSheet, Text, View, ScrollView,Image } from 'react-native'
  import { ThemedView } from '@/components/themed-view'

  const Icons = () => {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.row}>
          <ThemedView style={[styles.box, styles.A]}>

            <Text style={styles.boxText}> 
              <Image source={require('@/assets/images/favicon.png')}  /> EFFICIENCY 
           </Text>

          </ThemedView>

          <ThemedView style={[styles.box, styles.B]}>
            <Text style={styles.boxText}>CONSISTENCY — Bounce         <Image source={require('@/assets/images/favicon.png')} /></Text>
          </ThemedView>

          <ThemedView style={[styles.box, styles.C]}>
            <Text style={styles.boxText}>COMFORTABILITY — Collapse         <Image source={require('@/assets/images/favicon.png')} /></Text>
          </ThemedView>

          <ThemedView style={[styles.box, styles.D]}>
            <Text style={styles.boxText}>FEASIBILITY — Drop         <Image source={require('@/assets/images/favicon.png')} /></Text>
          </ThemedView>
        </View>
      </ScrollView>
    )
  }

  export default Icons

  const styles = StyleSheet.create({
    container: {
      padding: 12,
    },
    row: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    box: {
      width: '48%',
      minHeight: 120,
      borderRadius: 8,
      padding: 10,
      marginBottom: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    boxText: {
      color: '#ffffff',
      fontWeight: '700',
    },
    A: { backgroundColor: '#24785c' },
    B: { backgroundColor: 'hsla(25, 18%, 26%, 1.00)' },
    C: { backgroundColor: 'hsla(242, 65%, 24%, 1.00)' },
    D: { backgroundColor: '#58937fff' },
  })