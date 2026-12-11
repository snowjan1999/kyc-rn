import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { setActivation, init, extractFeature, similarity } from 'face-recognition-sdk';

// Selfie check for KYC. Activate once on launch. Keep the key out of git.
const LICENSE = 'PUT_YOUR_KEY_HERE';

export async function compare(a: string, b: string): Promise<number> {
  return similarity(await extractFeature(a), await extractFeature(b));
}

export default function App() {
  const [msg, setMsg] = useState('starting');

  useEffect(() => {
    (async () => {
      const act = await setActivation(LICENSE);
      const ok = act === 0 && (await init()) === 0;
      setMsg(ok ? 'ready' : 'engine error');
    })();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <Text>{msg}</Text>
    </View>
  );
}
