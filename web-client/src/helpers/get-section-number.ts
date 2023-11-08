type Course = {
  lectures: any[]
  modules: any[]
  sections: any[]
}

export const getSectionOverallNumber = (sectionId: string, course: Course): number => {
  const sorted = baseSort(course.sections)

  return sorted.findIndex(({ id }) => id === sectionId)
}

export const getModuleOverallNumber = (moduleId: string, course: Course): number => {
  const sorted = baseSort(course.modules)

  return sorted.findIndex(({ id }) => id === moduleId)
}

export const getLectureOverallNumber = (lectureId: string, course: Course): number => {
  const sorted = baseSort(course.lectures)

  return sorted.findIndex(({ id }) => id === lectureId)
}

export const getModuleScopedNumber = (moduleId: string, course: Course): number => {
  const module = course.modules.find(({ id }) => id === moduleId)

  let modules: any[]

  const section = course.sections.find((section) => section.id === module.section_id)

  if (section) {
    modules = course.modules.filter(({ section_id }) => section.id === section_id)
  } else {
    modules = course.modules
  }

  const sorted = baseSort(modules)

  return sorted.findIndex(({ id }) => id === moduleId)
}

export const getLectureScopedNumber = (lectureId: string, course: Course): number => {
  const lecture = course.lectures.find(({ id }) => id === lectureId)

  let lectures: any[]

  const module = course.modules.find((module) => module.id === lecture.moduleId)

  if (module) {
    lectures = course.lectures.filter(({ moduleId }) => module.id === moduleId)
  } else {
    lectures = course.lectures
  }  

  const sorted = baseSort(lectures)

  return sorted.findIndex(({ id }) => id === lectureId)
}

const baseSort = (pieces: any[]) => pieces.sort((a: any, b: any) => a.sort - b.sort)
