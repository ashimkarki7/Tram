import { useMemo, useState } from 'react';
import {
KeyboardAvoidingView,
Platform,
Pressable,
ScrollView,
Text,
TextInput,
useWindowDimensions,
View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createLoginStyles }  from '@inlineStyled/auth';
import { useLogin } from '@features/auth/hooks/useLogin'




export function LoginScreen() {
const { width, height } = useWindowDimensions();

const styles = useMemo(
  () =>
    createLoginStyles({
    width,
    height,
    }),
  [width, height]
);

const [citizenId, setCitizenId] = useState('');
const [password, setPassword] = useState('');
const [showPassword, setShowPassword] = useState(false);

const { mutateAsync: login, isPending } = useLogin();


const handleLogin = async () => {

if (!citizenId.trim() || !password.trim()) {
alert('Please enter both your ID and Password.');
return;
}
console.log(citizenId, password);
try {
await login({
citizenId,
password
});
// Note: Navigation to the home screen usually happens
// inside the useLogin hook on success, or you can add it here.
} catch (error) {
// Handle error (e.g., show error toast/alert)
console.error('Login failed:', error);
}
}


return (
  <SafeAreaView style={styles.safeArea}>
  <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
  >
  <ScrollView
    contentContainerStyle={styles.container}
    keyboardShouldPersistTaps="handled"
    showsVerticalScrollIndicator={false}
  >
  {/* Header */}

  <View style={styles.header}>
  <View style={styles.logoContainer}>
  <Ionicons
    name="shield"
    size={30}
    color="#FFFFFF"
  />
  </View>

  <Text style={styles.title}>
  CivicGuard Nepal
  </Text>

  <Text style={styles.subtitle}>
  Your Digital Gateway to Civic Responsibility & Safety
  </Text>
  </View>

  {/* Login Card */}

  <View style={styles.card}>
  {/* Citizen ID */}

  <View style={styles.fieldGroup}>
  <View style={styles.labelRow}>
  <Ionicons
    name="id-card-outline"
    size={14}
    color="#76676A"
  />

  <Text style={styles.label}>
  Phone Number or Citizen ID
  </Text>
  </View>

  <View style={styles.inputContainer}>
  <TextInput
    value={citizenId}
    onChangeText={setCitizenId}
    placeholder="98XXXXXXXX / ID-12345"
    placeholderTextColor="#C3B7B9"
    style={styles.input}
    autoCapitalize="none"
    autoCorrect={false}
  />
  </View>
  </View>

  {/* Password */}

  <View style={styles.fieldGroup}>
  <View style={styles.labelRow}>
  <Ionicons
    name="lock-closed-outline"
    size={14}
    color="#76676A"
  />

  <Text style={styles.label}>
  Password
  </Text>

  <Pressable style={styles.forgotButton}>
  <Text style={styles.forgotText}>
  Forgot?
  </Text>
  </Pressable>
  </View>

  <View style={styles.inputContainer}>
  <TextInput
    value={password}
    onChangeText={setPassword}
    placeholder="••••••••"
    placeholderTextColor="#C3B7B9"
    secureTextEntry={!showPassword}
    style={styles.input}
  />

  <Pressable
    onPress={() =>
      setShowPassword(previous => !previous)
    }
  >
  <Ionicons
    name={
    showPassword
      ? 'eye-off-outline'
      : 'eye-outline'
    }
    size={18}
    color="#8A7B7E"
  />
  </Pressable>
  </View>
  </View>

  {/* Login */}

  <Pressable style={styles.loginButton} onPress={handleLogin}>
  <Text style={styles.loginButtonText}>
  Login to Portal
  </Text>
  </Pressable>

  {/* Divider */}

  <View style={styles.divider}>
  <View style={styles.dividerLine} />

  <Text style={styles.dividerText}>
  OR CONTINUE WITH
  </Text>

  <View style={styles.dividerLine} />
  </View>

  {/* Biometrics */}

  <Pressable style={styles.biometricButton}>
  <Ionicons
    name="finger-print-outline"
    size={18}
    color="#668BD3"
  />

  <Text style={styles.biometricText}>
  Login with Biometrics
  </Text>
  </Pressable>

  {/* Registration */}

  <View style={styles.registerContainer}>
  <Text style={styles.registerDescription}>
  New to CivicGuard?{' '}
  </Text>

  <Pressable>
  <Text style={styles.registerText}>
  Register as a New Citizen
  </Text>
  </Pressable>
  </View>
  </View>

  {/* Security badges */}

  <View style={styles.securitySection}>
  <SecurityItem
    icon="shield-checkmark"
    label="Gov Secured"
    styles={styles}
  />

  <SecurityItem
    icon="search-circle"
    label="NID Validated"
    styles={styles}
  />

  <SecurityItem
    icon="shield-half"
    label="Encrypted"
    styles={styles}
  />
  </View>

  <Text style={styles.governmentNotice}>
  Official Government Gateway. Data handled in accordance
  with the National Cyber Security Policy.
  </Text>

  <View style={styles.footer}>
  <Text style={styles.copyright}>
  © 2024 CivicGuard Nepal | Ministry of Information and
  Communication Technology
  </Text>
  </View>
  </ScrollView>
  </KeyboardAvoidingView>
  </SafeAreaView>
);
}

type SecurityItemProps = {
icon: React.ComponentProps<typeof Ionicons>['name'];
label: string;
styles: ReturnType<typeof createLoginStyles>;
};

function SecurityItem({
icon,
label,
styles,
}: SecurityItemProps) {
return (
  <View style={styles.securityItem}>
  <Ionicons
    name={icon}
    size={22}
    color="#929292"
    style={styles.securityIcon}
  />

  <Text style={styles.securityText}>
  {label}
  </Text>
  </View>
);
}