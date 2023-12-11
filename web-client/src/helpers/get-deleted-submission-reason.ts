export enum DeletedReason {
  ANOTHER_TIER = 'anotherTier',
  MODULE_INACTIVE = 'moduleInactive',
  LECTURE_DELETED = 'lectureDeleted',
  LECTURE_INACTIVE = 'lectureInactive',
  CONTENT_DELETED = 'contentDeleted',
  CONTENT_INACTIVE = 'contentInactive',
  SUBMISSION_DELETED = 'submissionDeleted'
}

export const getDeletedReason = (submission: any, tierId: string): DeletedReason => {
  // if (submission.id === '073d5c2c-e652-4c1d-a047-9801c0c73272') {
  //   console.log('submission', submission, tierId)
  // }

  if (!submission.module.active) {
    return DeletedReason.MODULE_INACTIVE
  } else if (submission.lecture.deleted) {
    return DeletedReason.LECTURE_DELETED
  } else if (!submission.lecture.active) {
    return DeletedReason.LECTURE_INACTIVE
  } else if (submission.content.deleted) {
    return DeletedReason.CONTENT_DELETED
  } else if (!submission.content.active) {
    return DeletedReason.CONTENT_INACTIVE
  } else if (submission.deleted) {
    return DeletedReason.SUBMISSION_DELETED
  }

  return DeletedReason.SUBMISSION_DELETED
}
