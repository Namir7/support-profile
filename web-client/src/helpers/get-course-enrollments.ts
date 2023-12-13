export const getCourseEnrollments = (courseId: string, enrollments: any[]) =>
  enrollments.filter((enrollment) => enrollment.courseId === courseId)
