import { Audio } from "expo-av";

type SoundCue = "tap" | "correct" | "wrong" | "complete" | "exit";

const cueSettings: Record<SoundCue, { frequency: number; durationMs: number; volume: number }> = {
  tap: { frequency: 520, durationMs: 72, volume: 0.1 },
  correct: { frequency: 880, durationMs: 120, volume: 0.18 },
  wrong: { frequency: 180, durationMs: 150, volume: 0.12 },
  complete: { frequency: 1040, durationMs: 220, volume: 0.2 },
  exit: { frequency: 280, durationMs: 95, volume: 0.09 }
};

let audioModeReady = false;

function base64Encode(bytes: Uint8Array) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let output = "";

  for (let index = 0; index < bytes.length; index += 3) {
    const first = bytes[index];
    const second = bytes[index + 1];
    const third = bytes[index + 2];

    output += chars[first >> 2];
    output += chars[((first & 3) << 4) | ((second ?? 0) >> 4)];
    output += index + 1 < bytes.length ? chars[((second & 15) << 2) | ((third ?? 0) >> 6)] : "=";
    output += index + 2 < bytes.length ? chars[(third ?? 0) & 63] : "=";
  }

  return output;
}

function encodeWav(frequency: number, durationMs: number, volume: number) {
  const sampleRate = 22050;
  const sampleCount = Math.floor((sampleRate * durationMs) / 1000);
  const dataLength = sampleCount * 2;
  const buffer = new ArrayBuffer(44 + dataLength);
  const view = new DataView(buffer);

  const writeString = (offset: number, value: string) => {
    for (let index = 0; index < value.length; index += 1) {
      view.setUint8(offset + index, value.charCodeAt(index));
    }
  };

  writeString(0, "RIFF");
  view.setUint32(4, 36 + dataLength, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, dataLength, true);

  for (let index = 0; index < sampleCount; index += 1) {
    const envelope = 1 - index / sampleCount;
    const sample = Math.sin((2 * Math.PI * frequency * index) / sampleRate) * volume * envelope;
    view.setInt16(44 + index * 2, sample * 32767, true);
  }

  return `data:audio/wav;base64,${base64Encode(new Uint8Array(buffer))}`;
}

async function prepareAudioMode() {
  if (audioModeReady) {
    return;
  }

  await Audio.setAudioModeAsync({
    allowsRecordingIOS: false,
    playsInSilentModeIOS: true,
    shouldDuckAndroid: true,
    staysActiveInBackground: false
  });
  audioModeReady = true;
}

export function playSoundFx(cue: SoundCue) {
  void (async () => {
    try {
      await prepareAudioMode();
      const settings = cueSettings[cue];
      const { sound } = await Audio.Sound.createAsync(
        { uri: encodeWav(settings.frequency, settings.durationMs, settings.volume) },
        { shouldPlay: true, volume: settings.volume }
      );
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          void sound.unloadAsync();
        }
      });
    } catch {
      // Audio is progressive polish; gameplay should never block if a device refuses playback.
    }
  })();
}
