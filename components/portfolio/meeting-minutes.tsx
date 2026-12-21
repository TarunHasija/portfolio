"use client";

import { useEffect, useRef, useState } from "react";
import { TbDeviceSpeaker, TbMicrophone, TbX } from "react-icons/tb";
import { motion, useReducedMotion } from "motion/react";
import { ComposerWaveform } from "./composer-waveform";
import styles from "./playground-composer.module.css";

export function MeetingMinutes({ onClose, surfaceId }: { onClose: () => void; surfaceId: string }) {
  const reduced = useReducedMotion();
  const [deviceAudio, setDeviceAudio] = useState(true);
  const [microphone, setMicrophone] = useState(true);
  const [recording, setRecording] = useState(false);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => { close.current?.focus({ preventScroll: true }); }, []);
  return <motion.section layoutId={surfaceId} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 36, mass: 1 }} className={styles.meeting} aria-label="Meeting minutes">
    <motion.div layout="position">
    <header className={styles.meetingHeader}><h3><ComposerWaveform />Meeting minutes</h3><button ref={close} type="button" className={styles.iconButton} aria-label="Close meeting minutes" onClick={onClose}><TbX /></button></header>
    <div className={styles.meetingSources}>
      {[{ label: "Device audio", Icon: TbDeviceSpeaker, value: deviceAudio, change: setDeviceAudio }, { label: "Microphone", Icon: TbMicrophone, value: microphone, change: setMicrophone }].map(({ label, Icon, value, change }) => <div key={label} className={styles.meetingSource}>
        <span><Icon aria-hidden="true" />{label}</span><button type="button" role="switch" aria-label={label} aria-checked={value} className={styles.meetingSwitch} onClick={() => change(!value)}><span /></button>
      </div>)}
    </div>
    <p className={styles.meetingHelp}>Choose a tab, window, or screen, then enable “Share audio.” Only audio is recorded.</p>
    <div className={styles.meetingActions}><span>0:00 <span className={styles.meetingHelp}>/ 2:00:00</span></span><button type="button" className={styles.recordButton} disabled={!deviceAudio && !microphone} onClick={() => setRecording(!recording)}>{recording ? "Stop recording" : "Start recording"}</button></div>
    <p className={styles.meetingConsent}>By starting, you confirm you have consent from all parties.</p>
    </motion.div>
  </motion.section>;
}
