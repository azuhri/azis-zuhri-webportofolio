const PROJECT_MEDIA_ROOT = '/documentations/project'

const whatsappImages = (folder, date, times) => times.map(
  (time) => `${PROJECT_MEDIA_ROOT}/${folder}/WhatsApp Image ${date} at ${time}.jpeg`,
)

export const projectMedia = {
  wise: {
    label: 'wise.system.record',
    images: whatsappImages('wise.argomanunggal.id', '2026-08-18', [
      '16.44.49',
      '16.45.04',
      '16.45.18',
      '16.46.00',
      '16.46.49',
      '16.47.02',
      '16.47.51',
      '16.50.00',
      '16.50.20',
      '16.50.51',
      '16.51.46',
    ]),
  },
  hatch: {
    label: 'hatch.system.record',
    images: whatsappImages('hatch.ayammanggis.co.id', '2026-08-21', [
      '10.00.52',
      '10.01.03',
      '10.01.37',
      '10.01.50',
      '10.02.06',
    ]),
  },
  argoLearning: {
    label: 'argo.learning.system.record',
    images: whatsappImages('argo.learning.system', '2026-08-20', [
      '16.59.11',
      '16.59.22',
      '16.59.37',
      '16.59.48',
      '17.00.03',
      '17.00.23',
      '17.00.34',
      '17.00.45',
      '17.01.03',
      '17.01.16',
      '17.01.36',
      '17.01.55',
      '17.02.15',
      '17.02.32',
      '17.02.45',
    ]),
  },
  celestia: {
    label: 'celestia.system.record',
    images: whatsappImages('celestia.hybroindonesia.co.id', '2026-08-18', [
      '16.52.30',
      '16.52.38',
      '16.52.48',
      '16.53.13',
      '16.53.41',
      '16.53.57',
      '16.54.13',
      '16.54.59',
      '16.55.19',
      '16.55.55',
    ]),
  },
  viatelecom: {
    label: 'viatelecom.system.record',
    images: whatsappImages('viatelecom.id', '2026-08-20', [
      '17.06.00',
      '17.06.41',
      '17.06.51',
    ]),
  },
  ggfPlant: {
    label: 'iot.plant.system.record',
    images: whatsappImages('iot.plant.system', '2026-08-20', [
      '17.22.15',
      '17.22.45',
      '17.23.10',
      '17.23.29',
      '17.23.54',
      '17.24.27',
    ]),
  },
  bakoelomah: {
    label: 'bakoelomah.system.record',
    images: whatsappImages('bakoelomah.com', '2026-08-20', [
      '17.11.42',
      '17.11.55',
      '17.12.09',
      '17.12.24',
      '17.12.43',
      '17.12.58',
      '17.13.16',
      '17.13.33',
      '17.13.51',
      '17.14.15',
      '17.15.06',
      '17.15.40',
    ]),
  },
  lumoshive: {
    label: 'lumoshive.internal.system.record',
    images: whatsappImages('lumoshive.internal.app', '2026-08-20', [
      '17.28.45',
      '17.29.24',
      '17.30.01',
      '17.30.27',
      '17.30.46',
    ]),
  },
  ofireport: {
    label: 'ofireport.system.record',
    images: whatsappImages('ofireport', '2026-08-20', [
      '17.25.13',
      '17.25.35',
      '17.25.35 (1)',
      '17.25.54',
      '17.26.18',
    ]),
  },
}
