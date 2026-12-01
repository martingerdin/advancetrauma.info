import { Component } from '@geajs/core'
import meetingsStore from '../../stores/meetings-store'
import MeetingDetailView from './MeetingDetailView'

export default class MeetingContent extends Component {
  template() {
    if (meetingsStore.detailStatus === 'loading') {
      return (
        <section class="tmg-meeting-content">
          <p class="tmg-meeting-content__status">Loading selected update…</p>
        </section>
      )
    }

    if (meetingsStore.detailError) {
      return (
        <section class="tmg-meeting-content">
          <p class="tmg-meeting-content__status tmg-meeting-content__status--error">
            {meetingsStore.detailError}
          </p>
        </section>
      )
    }

    if (!meetingsStore.selectedMeeting) {
      return (
        <section class="tmg-meeting-content">
          <p class="tmg-meeting-content__status">Select an update to view its details.</p>
        </section>
      )
    }

    return <MeetingDetailView detail={meetingsStore.selectedMeeting} />
  }
}
