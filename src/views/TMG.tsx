import { Component } from '@geajs/core'
import LoginForm from '../components/tmg/LoginForm'
import MeetingContent from '../components/tmg/MeetingContent'
import MeetingList from '../components/tmg/MeetingList'
import membersAuthStore from '../stores/members-auth-store'
import meetingsStore from '../stores/meetings-store'

export default class TMG extends Component {
  onAfterRender() {
    meetingsStore.initialize()
  }

  template() {
    return (
      <section class="section section--muted">
        <div class="section__inner tmg">
          <header class="section__intro">
            <p class="section__eyebrow">Members Area</p>
            <h1 class="section__heading">Trial management</h1>
            <p class="section__lead">
              View Trial Team and Trial Management Group updates.
            </p>
          </header>

          {membersAuthStore.authenticated ? (
            <div class="tmg__layout">
              <MeetingList />
              <MeetingContent />
            </div>
          ) : (
            <LoginForm />
          )}
        </div>
      </section>
    )
  }
}
