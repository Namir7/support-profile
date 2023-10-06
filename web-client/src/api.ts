import axios from 'axios'
import { getToken } from './utils/get-token'

const API_URL = import.meta.env.VITE_API_URL

export enum Partial {
  COMPACT = 'COMPACT',
  DETAILED = 'DETAILED'
}

export enum LectureStatus {
  SUCCESS = 'success',
  IN_PROGRESS = 'inProgress',
  FAILED = 'failed'
}

const token = getToken()

export const fetchSupportProfile = (userId: string, type: keyof typeof Partial) =>
  axios
    .get(API_URL + `/users/support/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      },
      params: {
        partial: type
      }
    })
    .then((res) => res.data)

export const setLectureProgress = (userId: string, lectureId: string, status: LectureStatus) =>
  axios
    .patch(
      API_URL + `/lecture-progress/${userId}/${lectureId}`,
      {
        status
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
    .then((res) => res.data)
