<script setup lang="ts">
import StrategyDriven from './strategy-driven.vue'
import UsersTabView from '../views/users-tabs.view.vue'
import SupportProfile from './support-profile.vue'
import LoaderView from '../components-ui/loader.view.vue'

import { withError, withErrorAsync } from '../composables/use-error.composable'
import { getParams } from '../utils/get-params'
import { fetchMeUser, fetchUsers } from '../api'
import { Strategy } from '../enums/strategy.enum'
import { useMeUser } from '../composables/use-me-user'
import { useUsers } from '../composables/use-users.composable'
import { getUsers } from '../helpers/get-users'
import { sortUsers } from '../helpers/sort-users'
import { Errors } from '../enums/errors.enum'

const [{ currentId: userId, users }, setUser, setUsers] = useUsers()

const { data: params } = withError(() => getParams(location.href))

if (params.strategy === Strategy.SINGLE_BY_ID) {
  userId.value = params.userId

  setUser(params.userId)
} else if (params.strategy === Strategy.MULTIPLE_BY_EMAILS) {
  const { data: usersRaw } = await withErrorAsync(() => fetchUsers(params.emails))

  withError(
    () => {
      if (!usersRaw.length) {
        throw new Error(Errors.NO_USERS_FOUND)
      }
    },
    { throw: true }
  )

  let users = sortUsers(usersRaw)

  users = getUsers(usersRaw)

  setUser(users[0].id)
  setUsers(users)
}

const { data: meUserRaw } = await withErrorAsync(() => fetchMeUser())

useMeUser(meUserRaw)
</script>

<template>
  <strategy-driven :strategy="Strategy.MULTIPLE_BY_EMAILS">
    <users-tab-view :users="users" :active-user-id="userId" :set-active="setUser" />
  </strategy-driven>

  <Suspense :key="userId">
    <support-profile :user-id="userId" :key="userId" />

    <template #fallback>
      <LoaderView size="xl" color="purple" />
    </template>
  </Suspense>
</template>
