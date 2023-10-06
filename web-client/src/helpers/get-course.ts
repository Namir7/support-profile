type ReturnType = {
  course: any
  section: any
  module: any
  lecture: any
}

export const getCourseByLecture = (lectureId: string, courses: any[]): ReturnType => {
  const course = courses.find(({ lectures }) =>
    lectures.map((lecture: any) => lecture.id).includes(lectureId)
  )

  const lecture = course.lectures.find((lecture: any) => lecture.id === lectureId)
  const module = course.modules.find((module: any) => module.id === lecture.moduleId)
  const section = course.sections.find((section: any) => section.id === module.sectionId)

  return {
    course,
    section,
    module,
    lecture
  }
}
