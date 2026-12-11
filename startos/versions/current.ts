import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.1.16:5',
  releaseNotes: {
    en_US:
      'RustDesk Server stops without waiting for a running health check to finish.',
    es_ES:
      'RustDesk Server se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'RustDesk Server wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'RustDesk Server zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'RustDesk Server s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
