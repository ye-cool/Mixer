import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../hooks/useAuth';
import { sendCode, loginByPhone } from '../../services/authApi';

export default function LoginScreen() {
  const { login } = useAuth();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [step, setStep] = useState<'phone' | 'code' | 'birth'>('phone');
  const [cooldown, setCooldown] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSendCode = async () => {
    if (phone.length < 11) {
      Alert.alert('请输入正确的手机号');
      return;
    }
    setLoading(true);
    try {
      const result = await sendCode(phone);
      setCooldown(result.cooldown);
      setStep('code');
      // 开发环境：API 直接返回验证码，自动填入
      if ((result as any).code) {
        setCode((result as any).code);
      }
    } catch (err: any) {
      Alert.alert('发送失败', err.message);
    }
    setLoading(false);
  };

  const handleVerifyCode = () => {
    if (code.length < 4) {
      Alert.alert('请输入验证码');
      return;
    }
    setStep('birth');
  };

  const handleSubmit = async () => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
      Alert.alert('请输入正确格式的出生日期 (YYYY-MM-DD)');
      return;
    }

    setLoading(true);
    try {
      const result = await loginByPhone(phone, code, birthDate);
      await login(result.accessToken, result.refreshToken, result.user);
    } catch (err: any) {
      if (err.message?.includes('18')) {
        Alert.alert('年龄限制', '本应用仅限 18 岁以上用户使用');
      } else {
        Alert.alert('登录失败', err.message);
      }
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inner}
      >
        <Text style={styles.title}>欢迎来到 Mixer</Text>
        <Text style={styles.subtitle}>调酒社交平台</Text>

        {step === 'phone' && (
          <View style={styles.form}>
            <Text style={styles.label}>手机号</Text>
            <TextInput
              style={styles.input}
              placeholder="输入手机号"
              placeholderTextColor="#666"
              keyboardType="phone-pad"
              maxLength={11}
              value={phone}
              onChangeText={setPhone}
            />
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleSendCode}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.buttonText}>获取验证码</Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {step === 'code' && (
          <View style={styles.form}>
            <Text style={styles.label}>验证码已发送至 {phone}</Text>
            <TextInput
              style={styles.input}
              placeholder="输入 6 位验证码"
              placeholderTextColor="#666"
              keyboardType="number-pad"
              maxLength={6}
              value={code}
              onChangeText={setCode}
            />
            <TouchableOpacity style={styles.button} onPress={handleVerifyCode}>
              <Text style={styles.buttonText}>验证</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setStep('phone')}>
              <Text style={styles.link}>更换手机号</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 'birth' && (
          <View style={styles.form}>
            <Text style={styles.label}>请输入你的出生日期</Text>
            <Text style={styles.hint}>必须年满 18 岁才能使用 Mixer</Text>
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD (如 1998-05-20)"
              placeholderTextColor="#666"
              value={birthDate}
              onChangeText={setBirthDate}
            />
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.buttonText}>完成注册</Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        <Text style={styles.disclaimer}>
          注册即表示你同意 Mixer 的服务条款和隐私政策，{'\n'}
          并确认你已年满 18 岁。
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F23',
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#E94560',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8A8A9A',
    textAlign: 'center',
    marginBottom: 48,
  },
  form: {
    gap: 16,
  },
  label: {
    fontSize: 16,
    color: '#CCCCDD',
    marginBottom: 4,
  },
  hint: {
    fontSize: 13,
    color: '#E94560',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#2A2A3E',
  },
  button: {
    backgroundColor: '#E94560',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  link: {
    color: '#8A8A9A',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
  },
  disclaimer: {
    color: '#555566',
    textAlign: 'center',
    marginTop: 48,
    fontSize: 12,
    lineHeight: 18,
  },
});
