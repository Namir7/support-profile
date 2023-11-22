export type CertificateNode = {
  id: string
  title: string
  url: string
  type: CertificateType
}

export enum CertificateType {
  COURSE = 'course',
  WEBINAR = 'webinar'
}

export const getCertificates = (certificatesRaw: any[]): CertificateNode[] =>
  certificatesRaw
    .filter(({ file, template }) => file && template !== 'enrollment')
    .map((cert) => mapCertificate(cert))

const certType = (certificate: any): CertificateType => {
  if (certificate.courseId) {
    return CertificateType.COURSE
  } else if (certificate.webinarId) {
    return CertificateType.WEBINAR
  } else {
    throw new Error(`can't get certificate type: ${certificate.id}`)
  }
}

const mapCertificate = (certificate: any): CertificateNode => {
  const id = certificate.id
  const title = certificate.file.title

  const urlOrigin = certificate.file.url
  const url = urlOrigin.includes('original.pdf')
    ? urlOrigin.replace('original.pdf', '800xAUTO.png')
    : urlOrigin.replace('.pdf', '/800xAUTO.png')

  const type = certType(certificate)

  return {
    id,
    title,
    url,
    type
  }
}
