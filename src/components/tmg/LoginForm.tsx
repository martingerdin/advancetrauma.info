import { Component } from '@geajs/core'
import membersAuthStore from '../../stores/members-auth-store'
import meetingsStore from '../../stores/meetings-store'

export default class LoginForm extends Component {
  template() {
    return (
      <div class="tmg__login-card">
        <form
          class="contact-form"
          submit={(event: Event) => {
            void membersAuthStore.submitPassword(event).then((ok) => {
              if (ok) void meetingsStore.loadMeetings()
            })
          }}
        >
          <label>
            Password
            <input
              type="password"
              name="password"
              autocomplete="current-password"
              placeholder="Enter password"
              value={membersAuthStore.password}
              input={(event: Event) =>
                membersAuthStore.setPassword((event.target as HTMLInputElement).value)
              }
              disabled={!membersAuthStore.configured}
              required
            />
          </label>
          <button class="cta" type="submit" disabled={!membersAuthStore.configured}>
            Access trial updates
          </button>
          <p class={membersAuthStore.loginStatusClass}>{membersAuthStore.loginStatusMessage}</p>
        </form>
      </div>
    )
  }
}
