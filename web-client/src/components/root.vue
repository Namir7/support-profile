<script setup lang="ts">
import StrategyDriven from './strategy-driven.vue'
import UsersTabView from '../views/users-tabs.view.vue'
import SupportProfile from './support-profile.vue'
import LoaderView from '../components-ui/loader.view.vue'
import UnfoundEmailsListView from '../views/unfound-emails-list.view.vue'

import { withError, withErrorAsync } from '../composables/use-error.composable'
import { getParams } from '../utils/get-params'
import { fetchMeUser, fetchUsers } from '../api'
import { Strategy } from '../enums/strategy.enum'
import { useMeUser } from '../composables/use-me-user'
import { useUsers } from '../composables/use-users.composable'
import { getUsers } from '../helpers/get-users'
import { sortUsers } from '../helpers/sort-users'
import { Errors } from '../enums/errors.enum'
import { getUserEmails } from '../helpers/get-user-emails'

const [{ currentId: userId, users }, setUser, setUsers] = useUsers()
let unfoundEmails: string[] = []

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

  // emails

  const allUsersEmails: string[] = []

  for (const user of users) {
    const emails = getUserEmails(user.contactHistory).map(({ email }) => email)

    allUsersEmails.push(...emails, user.email)
  }

  for (const email of params.emails) {
    const includes = allUsersEmails.includes(email)

    if (!includes) {
      unfoundEmails.push(email)
    }
  }

  //

  setUser(users[0].id)
  setUsers(users)
}

const { data: meUserRaw } = await withErrorAsync(() => fetchMeUser())

useMeUser(meUserRaw)
</script>

<template>
  <strategy-driven :strategy="Strategy.MULTIPLE_BY_EMAILS">
    <users-tab-view
      :users="users"
      :active-user-id="userId"
      :set-active="setUser"
      :unfound-emails="unfoundEmails"
    />
  </strategy-driven>

  <Suspense v-if="userId" :key="userId">
    <support-profile :user-id="userId" :key="userId" />

    <template #fallback>
      <LoaderView size="xl" color="purple" />
    </template>
  </Suspense>

  <template v-if="!userId">
    <UnfoundEmailsListView :unfound-emails="unfoundEmails" />
  </template>
</template>
