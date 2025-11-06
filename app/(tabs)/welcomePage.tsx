import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useRouter } from 'expo-router';

// ✅ Additional helpful imports
import { LinearGradient } from 'expo-linear-gradient'; // for gradient backgrounds
import { Ionicons } from '@expo/vector-icons'; // for icons
import Animated, { FadeInDown } from 'react-native-reanimated'; // for smooth animations

const WelcomePage = () => {
  const backgroundColor = useThemeColor({}, 'background');
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <StatusBar
        barStyle={Platform.OS === 'ios' ? 'light-content' : 'default'}
      />

      {/* Optional gradient overlay */}
      <LinearGradient
        colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.8)']}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View entering={FadeInDown.delay(100)} style={styles.inner}>
        <Text style={styles.title}>Welcome Page</Text>

        <View style={styles.imageContainer}>
          <Image
            source={require('@/assets/images/favicon.png')}
            style={styles.image}
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/')} // ✅ correct route
          >
            <Ionicons name="person-add-outline" size={22} color="white" />
            <Text style={styles.buttonText}>  Sign Up</Text>
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => router.push('/loginPage')}>
              <Text style={styles.loginLink}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

export default WelcomePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
    justifyContent: 'space-around',
    marginVertical: 16,
    alignItems: 'center',
  },
  title: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 32,
    textAlign: 'center',
    marginTop: 40,
  },
  imageContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  image: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  buttonContainer: {
    alignItems: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#facc15', // yellow-400
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
  loginContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  loginText: {
    color: 'white',
    fontSize: 16,
  },
  loginLink: {
    color: '#facc15',
    fontWeight: 'bold',
    marginTop: 4,
  },
});
