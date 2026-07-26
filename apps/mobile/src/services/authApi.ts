const API_BASE = 'http://localhost:3000/api/v1';

export async function sendCode(phone: string): Promise<{ cooldown: number }> {
  const res = await fetch(`${API_BASE}/auth/send-code`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone }),
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message || '发送验证码失败');
  return data;
}

export async function loginByPhone(phone: string, code: string, birthDate: string) {
  const res = await fetch(`${API_BASE}/auth/login/phone`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, code, birthDate }),
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message || '登录失败');
  return data.data;
}

export async function loginByWechat(code: string, birthDate: string) {
  const res = await fetch(`${API_BASE}/auth/login/wechat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, birthDate }),
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message || '微信登录失败');
  return data.data;
}

export async function loginByApple(identityToken: string, birthDate: string) {
  const res = await fetch(`${API_BASE}/auth/login/apple`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identityToken, birthDate }),
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message || 'Apple 登录失败');
  return data.data;
}

export async function refreshToken(token: string) {
  const res = await fetch(`${API_BASE}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken: token }),
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message || '刷新令牌失败');
  return data.data.accessToken;
}
