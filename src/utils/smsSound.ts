let smsAudioCtx: AudioContext | null = null;
let smsAudioUnlocked = false;

function getSmsAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!smsAudioCtx) {
    smsAudioCtx = new AudioCtx();
  }
  return smsAudioCtx;
}

/**
 * Unlocks the dedicated SMS AudioContext inside a user gesture
 * (completely independent of LivePayoutToast mute settings).
 */
export function unlockSmsAudio(): void {
  try {
    const ctx = getSmsAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    if (!smsAudioUnlocked) {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
      smsAudioUnlocked = true;
    }
  } catch {
    // Ignore browser audio restrictions
  }
}

/**
 * Plays a dedicated SMS notification chime when a transaction message arrives.
 * Never muted by or coupled to other app sounds.
 */
export async function playSmsNotificationSound(): Promise<void> {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate([110, 60, 140]);
      } catch {
        // Ignore vibrate permission errors
      }
    }

    const ctx = getSmsAudioContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }
    if (ctx.state !== 'running') return;

    const now = ctx.currentTime;

    const playTone = (
      freq: number,
      startOffset: number,
      duration: number,
      peakGain: number
    ) => {
      const mainOsc = ctx.createOscillator();
      const harmonicOsc = ctx.createOscillator();
      const gain = ctx.createGain();

      mainOsc.type = 'sine';
      mainOsc.frequency.setValueAtTime(freq, now + startOffset);

      harmonicOsc.type = 'triangle';
      harmonicOsc.frequency.setValueAtTime(freq * 2, now + startOffset);

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.18, now + startOffset);

      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);

      mainOsc.connect(gain);
      harmonicOsc.connect(harmonicGain);
      harmonicGain.connect(gain);
      gain.connect(ctx.destination);

      mainOsc.start(now + startOffset);
      harmonicOsc.start(now + startOffset);
      mainOsc.stop(now + startOffset + duration + 0.03);
      harmonicOsc.stop(now + startOffset + duration + 0.03);
    };

    // Crisp two-tone mobile SMS notification chime (B5 -> E6)
    playTone(987.77, 0, 0.14, 0.24);
    playTone(1318.51, 0.12, 0.34, 0.28);
  } catch {
    // Ignore audio playback errors
  }
}
