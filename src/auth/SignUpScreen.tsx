import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { signUp } from 'aws-amplify/auth';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignUpScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<any>();

  const handleSignUp = async () => {
    if (!phoneNumber || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const { nextStep } = await signUp({
        username: "+91" + phoneNumber,
        password,
        options: {
          userAttributes: {
            phone_number: "+91" + phoneNumber, // Ensure E.164 format in real app (e.g., +91...)
          },
          autoSignIn: true,
        },
      });
      console.log('SignUp nextStep:', nextStep);

      if (nextStep.signUpStep === 'CONFIRM_SIGN_UP') {
        navigation.navigate('Otp', { phoneNumber, mode: 'SIGN_UP' });
      } else if (nextStep.signUpStep === 'COMPLETE_AUTO_SIGN_IN') {
         Alert.alert('Success', 'Account created!', [
             { text: 'OK', onPress: () => navigation.navigate('Home') }
         ]);
      } else {
        Alert.alert('Success', 'Sign up complete! Please login.');
        navigation.goBack();
      }

    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
        <View style={{
            flex:1,

        }}>
        {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              {/* Material Symbol equivalent */}
              <Text style={styles.logoIcon}>🚗</Text> 
              <Text style={styles.appName}>Driver Line</Text>
            </View>
          </View>
          {/* Main Content */}
          <View style={styles.main}>
            <View style={styles.card}>
              <Text style={styles.title}>Create your Account</Text>
              
              <View style={styles.form}>
                
                {/* Phone Input */}
                <View style={styles.inputContainer}>
                  <View style={styles.prefixContainer}>
                    <Text style={styles.prefixText}>+91</Text>
                  </View>
                  <TextInput
                    style={styles.inputWithPrefix}
                    placeholder="Mobile Number"
                    placeholderTextColor="#9ca3af" // gray-400
                    keyboardType="phone-pad"
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    autoCapitalize="none"
                  />
                </View>

                {/* Password Input */}
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#9ca3af" // gray-400
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                  />
                </View>

              </View>
            </View>
          </View>
          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.footerContent}>
              <TouchableOpacity 
                style={styles.primaryButton} 
                onPress={handleSignUp}
                activeOpacity={0.8}
              >
                <Text style={styles.primaryButtonText}>Sign Up</Text>
              </TouchableOpacity>

              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Already have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                  <Text style={styles.loginLink}>Log In</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f6f7f8', // background-light
    paddingHorizontal:16
  },
  header: {
    paddingTop: 64, // pt-16

    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  logoIcon: {
    fontSize: 48, // text-5xl (approx)
    color: '#137fec', // primary
  },
  appName: {
    fontSize: 36, // text-4xl
    fontWeight: '900', // font-black
    color: '#101922', // text-light
    letterSpacing: -1, // tracking-tighter
  },
  main: {
    flex: 1,
    marginTop: 64,
  },
  card: {
    width: '100%',
    maxWidth: 448, // max-w-md
    alignSelf: 'center',
  },
  title: {
    fontSize: 30, // text-3xl
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#101922', // text-light
    marginBottom: 32, // mb-8
    letterSpacing: -0.5, // tracking-tight
  },
  form: {
    gap: 20, // space-y-5
  },
  inputContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  prefixContainer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    paddingLeft: 16, // pl-4
    zIndex: 10,
  },
  prefixText: {
    color: '#6b7280', // text-light-secondary
    fontSize: 16,
    fontWeight: '500',
  },
  inputWithPrefix: {
    height: 56, // h-14
    width: '100%',
    backgroundColor: '#FFFFFF', // bg-white
    borderRadius: 12, // rounded-xl
    borderWidth: 1,
    borderColor: '#d1d5db', // border-gray-300
    paddingLeft: 56, // pl-14
    paddingRight: 16, // pr-4
    fontSize: 16,
    color: '#101922', // text-light
  },
  input: {
    height: 56, // h-14
    width: '100%',
    backgroundColor: '#FFFFFF', // bg-white
    borderRadius: 12, // rounded-xl
    borderWidth: 1,
    borderColor: '#d1d5db', // border-gray-300
    paddingHorizontal: 16, // px-4
    fontSize: 16,
    color: '#101922', // text-light
  },
  footer: {
    paddingTop: 32, // pt-8
    paddingBottom: 40, // pb-10
    width: '100%',
    maxWidth: 448, // max-w-md
    alignSelf: 'center',
  },
  footerContent: {
    gap: 16, // space-y-4
  },
  primaryButton: {
    height: 56, // h-14
    width: '100%',
    backgroundColor: '#137fec', // primary
    borderRadius: 12, // rounded-xl
    alignItems: 'center',
    justifyContent: 'center',
    // Shadow
    shadowColor: '#137fec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  loginText: {
    fontSize: 14, // text-sm
    color: '#6b7280', // text-text-light-secondary
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '600',
    color: '#137fec', // primary
    textDecorationLine: 'underline',
  },
});

export default SignUpScreen;
