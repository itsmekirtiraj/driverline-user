import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const WelcomeScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Background Image Layer */}
      <View style={styles.backgroundContainer}>
        <ImageBackground
          source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqmm74s83YYFd6NUrubNxqMhC5XHoMEzOfdHM63xt4zPkbVYmVUI7hgMOftwSRYkLj9ZvIQCI_qjjGvsG0jXOspVBB4VFAr9xL0sAjNsEUdunzP213x0mrV5TGCvZnXmIDV-rP7eR5c1qfmR88u4hL0pxpZiKn3SUJNPwiSeGi6LqgvXiKpzXV8O8viipqytWWU6FM3KFnxe5-lRX7qBMa5WsJOZmqwQrDZmUvGlqsLw6WAjJkmJap_-0U78_lkhvJXozMj3495uA" }}
          style={styles.backgroundImage}
          resizeMode="cover"
        >
           {/* Dark Overlay to match opacity: 0.15 effect properly over dark bg */}
           <View style={styles.overlay} /> 
        </ImageBackground>
      </View>

      {/* Content Layer */}
      <SafeAreaView style={styles.contentContainer}>
        
        {/* Header */}
        <View style={styles.header}>
            {/* Placeholder for Icon - using Emoji as vector icons not installed */}
            <Text style={styles.icon}>🚗</Text>
            <Text style={styles.brandName}>Driver Line</Text>
        </View>

        {/* Main Content */}
        <View style={styles.main}>
            <Text style={styles.headline}>Your Personal Driver Awaits</Text>
            <Text style={styles.subheadline}>Book professional, reliable drivers in minutes.</Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
            <TouchableOpacity 
                style={styles.primaryButton}
                onPress={() => navigation.navigate('SignUp')}
            >
                <Text style={styles.primaryButtonText}>Get Started</Text>
            </TouchableOpacity>

            <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Already have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.loginLink}>Log In</Text>
                </TouchableOpacity>
            </View>
        </View>

      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101922', // background-dark
  },
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#101922',
    opacity: 0.85, // Image is 0.15 opacity in design, so overlay is 0.85 opaque
  },
  contentContainer: {
    flex: 1,
    zIndex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 32,
    paddingBottom: 16,
    gap: 8,
  },
  icon: {
    fontSize: 32,
    color: '#137fec', // primary
  },
  brandName: {
    fontSize: 24,
    fontWeight: '900', // font-black
    color: '#FFFFFF',
    letterSpacing: -1, // tracking-tighter
  },
  main: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  headline: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 40, // leading-tight
  },
  subheadline: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)', // text-white/80
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 300,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 48, // added extra padding for bottom safe area
    width: '100%',
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#137fec', // primary
    borderRadius: 12, // rounded-xl
    height: 48,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    maxWidth: 480,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginText: {
    color: '#9dabb9', // text-[#9dabb9]
    fontSize: 14,
  },
  loginLink: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default WelcomeScreen;
