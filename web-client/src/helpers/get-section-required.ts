export enum SectionRequired {
  REQUIRED = 'REQUIRED',
  NON_REQUIRED = 'NON_REQUIRED'
}

export const getSectionRequired = (section: any): SectionRequired => {
  for (const module of section.modules) {
    for (const lecture of module.lectures) {
      if (lecture.required) {
        return SectionRequired.REQUIRED
      }
    }
  }

  return SectionRequired.NON_REQUIRED
}
