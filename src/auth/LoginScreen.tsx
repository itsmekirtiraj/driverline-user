import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { signIn, fetchAuthSession } from 'aws-amplify/auth';
import { SafeAreaView } from 'react-native-safe-area-context';

async function currentSession() {
  try {
    const { accessToken, idToken } = (await fetchAuthSession()).tokens ?? {};
    console.log("ID Token:", idToken?.toString());
    console.log("Access Token:", accessToken?.toString());
  } catch (err) {
    console.error("Error fetching session:", err);
  }
}

const LoginScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<any>();

  const handleLogin = async () => {
    if (!phoneNumber) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return;
    }

    try {
      const { nextStep } = await signIn({ username: `+91${phoneNumber}`, password: password });

      console.log('SignIn nextStep:', nextStep);
      
      if (nextStep.signInStep === 'CONFIRM_SIGN_UP' || nextStep.signInStep === 'CONFIRM_SIGN_IN_WITH_SMS_CODE') {
           navigation.navigate('Otp', { phoneNumber });
      } else {
           // Assuming login successful or other steps, could navigate to Home
           // For now, if no next step that blocks, we might be done.
           Alert.alert('Success', 'Logged in successfully!');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  useEffect(() => {
    currentSession();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{flex:1}}
        >
        <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Top App Bar */}
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                {/* Placeholder for arrow_back_ios_new */}
                <Text style={styles.backIcon}>{'<'}</Text> 
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Driver Line</Text>
            <View style={styles.headerRightPlaceholder} />
        </View>

        {/* Headline and Body */}
        <View style={styles.mainContent}>
            <Text style={styles.headline}>Welcome Back</Text>
            <Text style={styles.bodyText}>Please enter your details to sign in.</Text>

            {/* Form */}
            <View style={styles.form}>
                
                {/* Mobile Number */}
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Mobile Number</Text>
                    <View style={styles.inputContainer}>
                        <View style={styles.prefixContainer}>
                            <Text style={styles.prefixText}>+91</Text>
                            {/* Icon placeholder */}
                            <Text style={styles.dropdownIcon}>▼</Text>
                        </View>
                        <TextInput
                            style={styles.inputWithPrefix}
                            placeholder="Enter your mobile number"
                            placeholderTextColor="#617589"
                            keyboardType="phone-pad"
                            value={phoneNumber}
                            onChangeText={setPhoneNumber}
                            autoCapitalize="none"
                        />
                    </View>
                </View>

                {/* Password */}
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputWithSuffix}
                            placeholder="Enter your password"
                            placeholderTextColor="#617589"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                        />
                         <TouchableOpacity style={styles.suffixContainer}>
                            {/* Icon placeholder */}
                            <Text style={styles.eyeIcon}>👁️</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Forgot Password */}
                <TouchableOpacity style={styles.forgotPasswordContainer}>
                    <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </TouchableOpacity>

            </View>
            
            <View style={styles.spacer} />

            {/* Login Button */}
            <TouchableOpacity 
                style={styles.loginButton} 
                onPress={handleLogin}
                activeOpacity={0.8}
            >
                <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View style={styles.signUpContainer}>
                <Text style={styles.signUpText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                    <Text style={styles.signUpLink}>Sign Up</Text>
                </TouchableOpacity>
            </View>

        </View>

        </ScrollView>
        </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f6f7f8', // bg-background-light
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12, // slightly adjusted
    backgroundColor: '#f6f7f8',
  },
  backButton: {
    width: 48,
    height: 48,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#111418',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111418',
  },
  headerRightPlaceholder: {
    width: 48,
    height: 48,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  headline: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111418',
    marginBottom: 4,
    marginTop: 24,
  },
  bodyText: {
    fontSize: 16,
    color: '#617589',
    marginBottom: 12,
  },
  form: {
    marginTop: 32,
    gap: 16,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111418',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  prefixContainer: {
    height: 56, // h-14
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderRightWidth: 0,
    borderColor: '#dbe0e6',
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    paddingHorizontal: 12,
  },
  prefixText: {
    fontSize: 16,
    color: '#111418',
    marginRight: 4,
  },
  dropdownIcon: {
    fontSize: 12,
    color: '#617589',
  },
  inputWithPrefix: {
    flex: 1,
    height: 56,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#dbe0e6',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#111418',
  },
  inputWithSuffix: {
    flex: 1,
    height: 56,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#dbe0e6',
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderRightWidth: 0,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#111418',
  },
  suffixContainer: {
    height: 56,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderColor: '#dbe0e6',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  eyeIcon: {
    fontSize: 20,
    color: '#617589',
  },
  forgotPasswordContainer: {
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  forgotPasswordText: {
    color: '#137fec', // primary
    fontSize: 14,
    fontWeight: '500',
  },
  spacer: {
    flexGrow: 1,
  },
  loginButton: {
    height: 56, // h-14
    backgroundColor: '#137fec', // primary
    borderRadius: 12, // rounded-xl
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    width: '100%',
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  signUpText: {
    fontSize: 14,
    color: '#617589',
  },
  signUpLink: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#137fec', // primary
  },
});

export default LoginScreen;
