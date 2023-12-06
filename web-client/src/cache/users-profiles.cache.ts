type UserProfile = {
  id: string
  brief?: any
  detailed?: any
}

const _usersProfilesInMemoryCache: UserProfile[] = []

type AddDto = {
  id: string
  brief?: any
  detailed?: any
}

export const write = (dto: AddDto): void => {
  const index = _usersProfilesInMemoryCache.findIndex(({ id }) => id === dto.id)

  if (index === -1) {
    _usersProfilesInMemoryCache.push(dto)
  } else if (dto.detailed) {
    _usersProfilesInMemoryCache[index].detailed = dto.detailed
  }
}

export const read = (id: string): UserProfile | null => {
  return _usersProfilesInMemoryCache.find((userProfile) => userProfile?.id === id) || null
}

type cachingType = 'brief' | 'detailed'

export const withCache = (
  callback: () => any,
  params: {
    id: string
    type: cachingType
  }
) => {
  const { id, type } = params

  const fromCache = read(id)

  if (type === 'brief' && fromCache) {
    return fromCache.brief
  }

  if (type === 'detailed' && fromCache?.detailed) {
    return fromCache.detailed
  }

  const data = callback()

  write({
    id,
    ...(type === 'brief' && { brief: data }),
    ...(type === 'detailed' && { detailed: data })
  })

  return data
}
