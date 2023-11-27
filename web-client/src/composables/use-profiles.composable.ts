type Profile = {
  id: string
  brief: any
  detailed: any
}

const _profiles: Profile[] = []

type HookReturnType = [typeof _profiles]

export const useProfiles = () => {
  return
}
