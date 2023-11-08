export type CourseStructure = {
  id: string
  title: string
  sections: SectionNode[]
}

type SectionNode = {
  id: string
  title: string
  sort: number
  active: boolean
  published: boolean
  modules: ModuleNode[]
}

type ModuleNode = {
  id: string
  title: string
  number: string
  active: boolean
  published: boolean
  lectures: LectureNode[]
}

type LectureNode = {
  id: string
  title: string
  number: string
  active: boolean
  published: boolean
  required: boolean
}

export const getCourseStructure = (course: any) => {
  const sections = mapSections(course)

  for (const section of sections) {
    const modules = mapModules(section.id, course)
    section.modules = modules

    for (const module of modules) {
      const lectures = mapLectures(module.id, course)

      module.lectures = lectures
    }
  }

  const id = course.id
  const title = course.title

  return { id, title, sections }
}

export const getLecture = (lectureId: string, course: CourseStructure) => {
  for (const section of course.sections) {
    for (const module of section.modules) {
      for (const lecture of module.lectures) {
        if (lecture.id === lectureId) {
          return lecture
        }
      }
    }
  }
}

const mapSections = (course: any): SectionNode[] =>
  (course.sections.length
    ? course.sections.map((section: any) => ({
        id: section.id,
        title: section.title || null,
        sort: section.sort,
        active: section.active,
        published: section.published,
        modules: []
      }))
    : [{ id: null, modules: [] }]
  ).sort((a: any, b: any) => a.sort - b.sort)

const mapModules = (sectionId: string, course: any): ModuleNode[] =>
  course.modules
    .filter((module: any) => module.section_id === sectionId)
    .map((module: any) => ({
      id: module.id,
      title: module.title,
      sort: module.sort,
      number: module.customNumber || module.number,
      active: module.active,
      published: module.published,
      lectures: []
    }))
    .sort((a: any, b: any) => a.sort - b.sort)

const mapLectures = (moduleId: string, course: any): LectureNode[] =>
  course.lectures
    .filter((lecture: any) => lecture.moduleId === moduleId && lecture.active && lecture.published)
    .map((lecture: any) => ({
      id: lecture.id,
      title: lecture.title,
      sort: lecture.sort,
      number: lecture.customNumber || lecture.number,
      active: lecture.active,
      published: lecture.published,
      required: lecture.required
    }))
    .sort((a: any, b: any) => a.sort - b.sort)
