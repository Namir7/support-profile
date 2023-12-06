import axios, { AxiosError } from 'axios'
import { getToken } from './utils/get-token'
import { Errors } from './enums/errors.enum'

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

axios.interceptors.request.use(
  (config) => config,
  (err) => {
    console.log('axios err request', err)

    return Promise.reject(err)
  }
)

axios.interceptors.response.use(
  (res) => res,
  (err) => {
    console.log('axios err respose', err)

    if (err.code === AxiosError.ERR_NETWORK) {
      throw new Error(Errors.SERVER_UNREACHABLE)
    } else if (err.response.status === 403) {
      throw new Error(Errors.PERMISSION_DENIED)
    } else if (err.response.status === 401) {
      throw new Error(Errors.NOT_AUTHORIZED)
    } else if (err.response.status === 500) {
      throw new Error(Errors.SERVER_INTERNAL_ERROR)
    }

    return Promise.reject(err)
  }
)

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

export const fetchUsers = (emails: string[]) =>
  axios
    .get(API_URL + '/users/by-emails', {
      headers: {
        Authorization: `Bearer ${token}`
      },
      params: {
        emails,
        checkContactHistory: true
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
    .then(async (res) => res.data)

export const fetchMeUser = () =>
  axios
    .get(API_URL + '/auth/info', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then((res) => res.data)
