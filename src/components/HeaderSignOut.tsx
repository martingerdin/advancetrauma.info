import { Component } from '@geajs/core'
import navStore from '../stores/nav-store'
import membersAuthStore from '../stores/members-auth-store'
import meetingsStore from '../stores/meetings-store'

/** Quiet header action, shown next to Trial management once the shared session is active. */
export default class HeaderSignOut extends Component {
  template() {
    return (
      <li
        class={
          membersAuthStore.authenticated
            ? 'site-header__sign-out-item'
            : 'site-header__sign-out-item site-header__sign-out-item--hidden'
        }
      >
        <button
          class="site-header__sign-out"
          type="button"
          click={() => {
            membersAuthStore.logout()
            meetingsStore.reset()
            navStore.close()
          }}
        >
          Sign out
        </button>
      </li>
    )
  }
}
