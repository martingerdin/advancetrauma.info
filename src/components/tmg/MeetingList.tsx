import { Component } from '@geajs/core'
import meetingsStore, { meetingGroupFilters } from '../../stores/meetings-store'
import MeetingGroupFilter from './MeetingGroupFilter'
import MeetingListItem from './MeetingListItem'

export default class MeetingList extends Component {
  template() {
    return (
      <aside class="tmg-meeting-list">
        <h2 class="tmg-meeting-list__title">Updates</h2>

        <div class="tmg-meeting-list__filters filters__checkboxes" role="group" aria-label="Filter updates">
          {meetingGroupFilters.map((group) => (
            <MeetingGroupFilter key={group.id} groupId={group.id} label={group.label} />
          ))}
        </div>

        {meetingsStore.meetingsMessage ? (
          <p class={meetingsStore.meetingsMessageClass}>{meetingsStore.meetingsMessage}</p>
        ) : (
          <ul class="tmg-meeting-list__items">
            {meetingsStore.filteredMeetings.map((meeting) => (
              <MeetingListItem key={meeting.key} meeting={meeting} />
            ))}
          </ul>
        )}
      </aside>
    )
  }
}
