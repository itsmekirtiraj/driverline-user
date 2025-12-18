import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  confirmSignIn,
  confirmSignUp,
  autoSignIn,
  resendSignUpCode,
} from 'aws-amplify/auth';
import { SafeAreaView } from 'react-native-safe-area-context';

const OtpScreen = () => {
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(59);
  const [canResend, setCanResend] = useState(false);

  // Create a ref for the hidden text input to focus it when boxes are tapped
  const inputRef = useRef<TextInput>(null);

  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { phoneNumber, mode } = route.params || {}; // mode: 'SIGN_IN' | 'SIGN_UP'

  // Ensure +91 prefix is present but not duplicated
  const formattedPhoneNumber = phoneNumber?.startsWith('+91')
    ? phoneNumber
    : `+91${phoneNumber}`;
  const displayPhoneNumber = phoneNumber
    ? formattedPhoneNumber
    : '+91-XXXXXX1234';

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleResend = async () => {
    if (!canResend) return;

    try {
      await resendSignUpCode({ username: displayPhoneNumber });
      Alert.alert('Success', 'Code resent successfully!');
      setTimer(59);
      setCanResend(false);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleVerify = async () => {
    if (otp.length !== 6) {
      Alert.alert('Error', 'Please enter a valid 6-digit code');
      return;
    }

    try {
      if (mode === 'SIGN_UP') {
        const { isSignUpComplete, nextStep } = await confirmSignUp({
          username: displayPhoneNumber,
          confirmationCode: otp,
        });
        console.log('ConfirmSignUp response:', isSignUpComplete);
        console.log('ConfirmSignUp nextStep:', nextStep);

        if (isSignUpComplete) {
          try {
            const signInOutput = await autoSignIn();
            console.log('AutoSignIn success:', signInOutput);
            navigation.reset({ index: 0, routes: [{ name: 'App' }] });
          } catch (autoSignInError) {
            console.log(
              'AutoSignIn failed, redirecting to login:',
              autoSignInError,
            );
            Alert.alert('Success', 'Phone verified! Please login manually.', [
              { text: 'OK', onPress: () => navigation.navigate('Login') },
            ]);
          }
        }
      } else {
        // Default to SIGN_IN (or explicitly check)
        const response = await confirmSignIn({ challengeResponse: otp });
        console.log('ConfirmSignIn response:', response);
        navigation.reset({ index: 0, routes: [{ name: 'App' }] }); // Navigate to Main App
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  // Render the 6 OTP boxes
  const renderOtpBoxes = () => {
    const boxes = [];
    for (let i = 0; i < 6; i++) {
      const digit = otp[i] || '';
      const isActive = i === otp.length; // Highlight the current box waiting for input
      boxes.push(
        <View
          key={i}
          style={[
            styles.otpBox,
            isActive && styles.otpBoxActive,
            digit !== '' && styles.otpBoxFilled,
          ]}
        >
          <Text style={styles.otpText}>{digit}</Text>
        </View>,
      );
    }
    return boxes;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            >
              <Text style={styles.backIcon}>{'<'}</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>OTP Verification</Text>
            <View style={styles.headerRightPlaceholder} />
          </View>

          <View style={styles.mainContent}>
            {/* Texts */}
            <Text style={styles.headline}>Enter Code</Text>
            <Text style={styles.bodyText}>
              We've sent a 6-digit code to your phone number{' '}
              {displayPhoneNumber}. Please enter it below.
            </Text>

            {/* OTP Input Section */}
            <View style={styles.otpContainer}>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => inputRef.current?.focus()}
                style={styles.otpBoxesContainer}
              >
                {renderOtpBoxes()}
              </TouchableOpacity>

              {/* Hidden Input */}
              <TextInput
                ref={inputRef}
                style={styles.hiddenInput}
                value={otp}
                onChangeText={text => {
                  if (text.length <= 6) setOtp(text);
                }}
                keyboardType="number-pad"
                maxLength={6}
                autoFocus={true}
              />
            </View>

            {/* Resend Timer */}
            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>Didn't receive the code? </Text>
              <TouchableOpacity disabled={!canResend} onPress={handleResend}>
                <Text
                  style={[
                    styles.resendLink,
                    !canResend && styles.resendLinkDisabled,
                  ]}
                >
                  {canResend
                    ? 'Resend'
                    : `Resend in 00:${timer.toString().padStart(2, '0')}`}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={[
                styles.verifyButton,
                otp.length !== 6 && styles.verifyButtonDisabled,
              ]}
              onPress={handleVerify}
              disabled={otp.length !== 6}
            >
              <Text style={styles.verifyButtonText}>Verify</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.helpLinkContainer}>
              <Text style={styles.helpLink}>Having trouble?</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F2F7', // background-light
  },
  scrollContent: {
    flexGrow: 1,
    minHeight: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F2F2F7',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#1C1C1E', // dark
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginRight: 40, // Balance the back button
  },
  headerRightPlaceholder: {
    width: 40,
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  headline: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 8,
    textAlign: 'center',
  },
  bodyText: {
    fontSize: 16,
    color: '#8A8A8E',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  otpContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 32,
  },
  otpBoxesContainer: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
    width: '100%',
  },
  otpBox: {
    width: 48, // w-12 approx
    height: 56, // h-14
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#D1D5DB', // gray-300
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxActive: {
    borderColor: '#0A74DA', // primary
    // You could add a ring or shadow here if desired
  },
  otpBoxFilled: {
    borderColor: '#0A74DA', // primary
  },
  otpText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  resendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resendText: {
    fontSize: 14,
    color: '#8A8A8E',
  },
  resendLink: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0A74DA', // primary
  },
  resendLinkDisabled: {
    color: '#8A8A8E',
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  verifyButton: {
    width: '100%',
    backgroundColor: '#0A74DA', // primary
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyButtonDisabled: {
    opacity: 0.5,
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  helpLinkContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  helpLink: {
    color: '#0A74DA',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default OtpScreen;
